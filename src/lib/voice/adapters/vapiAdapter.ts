import { logVoiceEvent } from "../logger";
import type { VoiceAdapterCallbacks, VoiceProviderAdapter } from "../types";

type VapiInstance = import("@vapi-ai/web").default;

export class VapiVoiceAdapter implements VoiceProviderAdapter {
  public readonly id = "vapi" as const;
  private client: VapiInstance | null = null;
  private activeEpoch = 0;
  private assistantTurnCounter = 0;
  private userTurnCounter = 0;
  private currentAssistantSegmentId: string | null = null;
  private currentUserSegmentId: string | null = null;
  private speakingState: "listening" | "speaking" = "listening";

  public async start(callbacks: VoiceAdapterCallbacks): Promise<void> {
    const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY?.trim();
    const assistantId = process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID?.trim();

    if (!publicKey || !assistantId) {
      throw new Error(
        "Vapi is not configured. Please set NEXT_PUBLIC_VAPI_PUBLIC_KEY and NEXT_PUBLIC_VAPI_ASSISTANT_ID."
      );
    }

    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      throw new Error(
        "Microphone audio is not supported in this browser environment."
      );
    }

    await this.dispose();
    this.activeEpoch = callbacks.epoch;
    this.assistantTurnCounter = 0;
    this.userTurnCounter = 0;
    this.currentAssistantSegmentId = null;
    this.currentUserSegmentId = null;
    this.speakingState = "listening";

    logVoiceEvent("[Vapi]", "initializing_sdk", { epoch: callbacks.epoch });
    const { default: Vapi } = await import("@vapi-ai/web");

    if (this.activeEpoch !== callbacks.epoch) return;

    const vapi = new Vapi(publicKey);
    this.client = vapi;

    vapi.on("call-start", () => {
      if (this.activeEpoch !== callbacks.epoch) return;
      logVoiceEvent("[Vapi]", "call_started", { epoch: callbacks.epoch });
      callbacks.onConnectionChange(callbacks.epoch, "connected");
      callbacks.onConversationChange(callbacks.epoch, "listening");
    });

    vapi.on("call-end", () => {
      if (this.activeEpoch !== callbacks.epoch) return;
      logVoiceEvent("[Vapi]", "call_ended", { epoch: callbacks.epoch });
      this.currentAssistantSegmentId = null;
      this.currentUserSegmentId = null;
      callbacks.onConnectionChange(callbacks.epoch, "idle");
    });

    vapi.on("speech-start", () => {
      if (this.activeEpoch !== callbacks.epoch) return;
      this.speakingState = "speaking";
      this.assistantTurnCounter += 1;
      this.currentAssistantSegmentId = `vapi-ast-${callbacks.epoch}-${this.assistantTurnCounter}`;
      callbacks.onConversationChange(callbacks.epoch, "speaking");
    });

    vapi.on("speech-end", () => {
      if (this.activeEpoch !== callbacks.epoch) return;
      this.speakingState = "listening";
      this.currentAssistantSegmentId = null;
      callbacks.onConversationChange(callbacks.epoch, "listening");
    });

    vapi.on("message", (msg: Record<string, unknown>) => {
      if (this.activeEpoch !== callbacks.epoch) return;
      if (msg?.type !== "transcript") return;

      const role = msg.role === "assistant" ? "assistant" : "user";
      const transcript = typeof msg.transcript === "string" ? msg.transcript.trim() : "";
      if (!transcript) return;

      const isFinal = msg.transcriptType === "final";

      if (role === "user") {
        if (!this.currentUserSegmentId) {
          this.userTurnCounter += 1;
          this.currentUserSegmentId = `vapi-usr-${callbacks.epoch}-${this.userTurnCounter}`;
        }
        const segId = this.currentUserSegmentId;
        callbacks.onTranscript(callbacks.epoch, {
          id: segId,
          segmentId: segId,
          role: "user",
          text: transcript,
          isFinal,
          provider: "vapi",
        });
        if (isFinal) {
          this.currentUserSegmentId = null;
          if (this.speakingState !== "speaking") {
            callbacks.onConversationChange(callbacks.epoch, "processing");
          }
        }
      } else {
        if (!this.currentAssistantSegmentId) {
          this.assistantTurnCounter += 1;
          this.currentAssistantSegmentId = `vapi-ast-${callbacks.epoch}-${this.assistantTurnCounter}`;
        }
        const segId = this.currentAssistantSegmentId;
        // Show assistant response smoothly upon completion (or preserve partial if interrupted)
        if (isFinal) {
          callbacks.onTranscript(callbacks.epoch, {
            id: segId,
            segmentId: segId,
            role: "assistant",
            text: transcript,
            isFinal: true,
            provider: "vapi",
          });
          this.currentAssistantSegmentId = null;
        } else {
          callbacks.onTranscript(callbacks.epoch, {
            id: segId,
            segmentId: segId,
            role: "assistant",
            text: transcript,
            isFinal: false,
            provider: "vapi",
          });
        }
      }
    });

    vapi.on("error", (err: unknown) => {
      if (this.activeEpoch !== callbacks.epoch) return;
      const rawMsg =
        err instanceof Error
          ? err.message
          : typeof err === "object" && err !== null && "message" in err
          ? String((err as { message: unknown }).message)
          : "Vapi voice connection encountered an error.";

      const friendly = /permission|notallowed|denied/i.test(rawMsg)
        ? "Microphone permission was denied. Please allow microphone access in your browser and try again."
        : rawMsg;

      logVoiceEvent("[Vapi]", "session_error", { error: friendly }, "error");
      callbacks.onError(callbacks.epoch, friendly);
      void this.dispose();
    });

    try {
      logVoiceEvent("[Vapi]", "session_starting", { epoch: callbacks.epoch });
      await vapi.start(assistantId);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to start Vapi conversation.";
      const friendly = /permission|notallowed|denied/i.test(msg)
        ? "Microphone permission was denied. Please allow microphone access to start voice chat."
        : msg;
      logVoiceEvent("[Vapi]", "start_failed", { error: friendly }, "error");
      await this.dispose();
      throw new Error(friendly);
    }
  }

  public async setMuted(muted: boolean): Promise<void> {
    if (!this.client) return;
    this.client.setMuted(muted);
    logVoiceEvent("[Vapi]", "microphone_mute_toggled", { muted });
  }

  public async sendText(text: string): Promise<void> {
    if (!this.client) {
      throw new Error("Start a Vapi voice session before sending messages.");
    }
    this.client.send({
      type: "add-message",
      message: { role: "user", content: text },
      triggerResponseEnabled: true,
    });
  }

  public async stop(): Promise<void> {
    logVoiceEvent("[Vapi]", "session_stopping", { epoch: this.activeEpoch });
    await this.dispose();
  }

  public async dispose(): Promise<void> {
    this.activeEpoch += 1;
    const current = this.client;
    this.client = null;
    if (current) {
      try {
        current.removeAllListeners();
        await current.stop();
      } catch (err) {
        logVoiceEvent(
          "[Vapi]",
          "cleanup_warning",
          { error: err instanceof Error ? err.message : "unknown" },
          "warn"
        );
      }
      logVoiceEvent("[Vapi]", "cleanup_completed");
    }
  }
}
