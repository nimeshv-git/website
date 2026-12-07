import { logVoiceEvent } from "../logger";
import type { VoiceAdapterCallbacks, VoiceProviderAdapter } from "../types";

type LiveKitRoom = import("livekit-client").Room;

export class LiveKitVoiceAdapter implements VoiceProviderAdapter {
  public readonly id = "livekit" as const;
  private room: LiveKitRoom | null = null;
  private audioElements: HTMLMediaElement[] = [];
  private currentRoomName: string | null = null;
  private activeEpoch = 0;

  public getRoomName(): string | null {
    return this.currentRoomName;
  }

  public async start(
    callbacks: VoiceAdapterCallbacks,
    options?: { enableAvatar?: boolean }
  ): Promise<void> {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      throw new Error(
        "Microphone audio is not supported in this browser environment."
      );
    }

    await this.dispose();
    this.activeEpoch = callbacks.epoch;

    logVoiceEvent("[LiveKit]", "token_request_start", {
      epoch: callbacks.epoch,
      enableAvatar: Boolean(options?.enableAvatar),
    });

    const res = await fetch("/api/livekit-token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enableAvatar: Boolean(options?.enableAvatar) }),
    });

    const data = (await res.json()) as {
      url?: string;
      token?: string;
      roomName?: string;
      agentName?: string;
      error?: string;
    };

    if (!res.ok || !data.url || !data.token || !data.roomName) {
      const errMsg =
        data.error || "Unable to obtain LiveKit access token from server.";
      logVoiceEvent(
        "[LiveKit]",
        "token_request_failed",
        { status: res.status, error: errMsg },
        "error"
      );
      throw new Error(errMsg);
    }

    if (this.activeEpoch !== callbacks.epoch) return;

    this.currentRoomName = data.roomName;
    logVoiceEvent("[LiveKit]", "token_received", {
      agentName: data.agentName ?? "Carmelia_AI",
    });

    const { Room, RoomEvent, Track, ConnectionState } = await import(
      "livekit-client"
    );

    if (this.activeEpoch !== callbacks.epoch) return;

    const room = new Room({
      adaptiveStream: true,
      dynacast: true,
    });
    this.room = room;

    room.on(RoomEvent.ConnectionStateChanged, (connState) => {
      if (this.activeEpoch !== callbacks.epoch) return;
      if (connState === ConnectionState.Reconnecting) {
        callbacks.onConnectionChange(callbacks.epoch, "reconnecting");
      } else if (connState === ConnectionState.Connected) {
        callbacks.onConnectionChange(callbacks.epoch, "connected");
      }
    });

    room.on(RoomEvent.Disconnected, () => {
      if (this.activeEpoch !== callbacks.epoch) return;
      logVoiceEvent("[LiveKit]", "room_disconnected", { epoch: callbacks.epoch });
      callbacks.onAvatarVideoTrack?.(callbacks.epoch, null);
      callbacks.onConnectionChange(callbacks.epoch, "idle");
    });

    room.on(RoomEvent.TrackSubscribed, (track, _publication, participant) => {
      if (this.activeEpoch !== callbacks.epoch) return;

      if (track.kind === Track.Kind.Audio) {
        const audioEl = track.attach();
        audioEl.autoplay = true;
        audioEl.style.display = "none";
        document.body.appendChild(audioEl);
        this.audioElements.push(audioEl);
        logVoiceEvent("[LiveKit]", "remote_audio_subscribed", {
          participant: participant.identity,
        });
      } else if (track.kind === Track.Kind.Video) {
        logVoiceEvent("[BeyondPresence]", "avatar_video_track_subscribed", {
          participant: participant.identity,
        });
        callbacks.onAvatarVideoTrack?.(callbacks.epoch, track.mediaStreamTrack);
      }
    });

    room.on(RoomEvent.TrackUnsubscribed, (track) => {
      if (this.activeEpoch !== callbacks.epoch) return;
      if (track.kind === Track.Kind.Audio) {
        const detached = track.detach();
        detached.forEach((el) => el.remove());
      } else if (track.kind === Track.Kind.Video) {
        callbacks.onAvatarVideoTrack?.(callbacks.epoch, null);
      }
    });

    room.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
      if (this.activeEpoch !== callbacks.epoch) return;
      const remoteSpeaking = speakers.some(
        (p) => p.identity !== room.localParticipant.identity
      );
      const localSpeaking = speakers.some(
        (p) => p.identity === room.localParticipant.identity
      );
      if (remoteSpeaking) {
        callbacks.onConversationChange(callbacks.epoch, "speaking");
      } else if (localSpeaking) {
        callbacks.onConversationChange(callbacks.epoch, "listening");
      } else {
        callbacks.onConversationChange(callbacks.epoch, "listening");
      }
    });

    // Official LiveKit lk.transcription text stream handler (replaces deprecated TranscriptionReceived)
    room.registerTextStreamHandler(
      "lk.transcription",
      async (reader, participantInfo) => {
        if (this.activeEpoch !== callbacks.epoch) return;
        let message = "";
        try {
          message = (await reader.readAll()).trim();
        } catch {
          return;
        }
        if (!message) return;

        const attrs = reader.info.attributes ?? {};
        const isFinal = attrs["lk.transcription_final"] !== "false";
        const segmentId =
          attrs["lk.segment_id"] || reader.info.id || `lk-${Date.now()}`;
        const isLocalUser =
          participantInfo.identity === room.localParticipant.identity;

        callbacks.onTranscript(callbacks.epoch, {
          id: `${isLocalUser ? "usr" : "ast"}-${segmentId}`,
          segmentId,
          role: isLocalUser ? "user" : "assistant",
          text: message,
          isFinal,
          provider: "livekit",
        });

        if (isLocalUser && isFinal) {
          callbacks.onConversationChange(callbacks.epoch, "processing");
        }
      }
    );

    try {
      logVoiceEvent("[LiveKit]", "connecting_to_room", {
        epoch: callbacks.epoch,
      });
      await room.connect(data.url, data.token);

      if (this.activeEpoch !== callbacks.epoch) {
        await this.dispose();
        return;
      }

      try {
        await room.localParticipant.setMicrophoneEnabled(true);
      } catch (micErr) {
        const msg =
          micErr instanceof Error
            ? micErr.message
            : "Microphone permission denied.";
        await this.dispose();
        throw new Error(
          /permission|notallowed|denied/i.test(msg)
            ? "Microphone permission was denied. Please allow microphone access to talk with 10xResort.Ai."
            : msg
        );
      }

      logVoiceEvent("[LiveKit]", "session_connected", {
        epoch: callbacks.epoch,
        agentName: data.agentName ?? "Carmelia_AI",
      });
      callbacks.onConnectionChange(callbacks.epoch, "connected");
      callbacks.onConversationChange(callbacks.epoch, "listening");
    } catch (err) {
      const errMsg =
        err instanceof Error ? err.message : "Failed to connect to LiveKit room.";
      logVoiceEvent("[LiveKit]", "connection_failed", { error: errMsg }, "error");
      await this.dispose();
      throw new Error(errMsg);
    }
  }

  public async setMuted(muted: boolean): Promise<void> {
    if (!this.room) return;
    await this.room.localParticipant.setMicrophoneEnabled(!muted);
    logVoiceEvent("[LiveKit]", "microphone_mute_toggled", { muted });
  }

  public async sendText(text: string): Promise<void> {
    if (!this.room) {
      throw new Error("Connect to LiveKit before sending text messages.");
    }
    await this.room.localParticipant.sendText(text, { topic: "lk.chat" });
  }

  public async stop(): Promise<void> {
    logVoiceEvent("[LiveKit]", "session_stopping", { epoch: this.activeEpoch });
    await this.dispose();
  }

  public async dispose(): Promise<void> {
    this.activeEpoch += 1;
    this.currentRoomName = null;

    this.audioElements.forEach((el) => {
      try {
        el.pause();
        el.srcObject = null;
        el.remove();
      } catch {
        // Ignore DOM cleanup errors
      }
    });
    this.audioElements = [];

    const currentRoom = this.room;
    this.room = null;
    if (currentRoom) {
      try {
        currentRoom.unregisterTextStreamHandler("lk.transcription");
      } catch {
        // Ignore if not registered
      }
      try {
        await currentRoom.localParticipant.setMicrophoneEnabled(false);
      } catch {
        // Ignore if mic wasn't acquired
      }
      try {
        currentRoom.removeAllListeners();
        await currentRoom.disconnect();
      } catch (err) {
        logVoiceEvent(
          "[LiveKit]",
          "cleanup_warning",
          { error: err instanceof Error ? err.message : "unknown" },
          "warn"
        );
      }
      logVoiceEvent("[LiveKit]", "cleanup_completed");
    }
  }
}
