"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useRef,
  useCallback,
  useState,
} from "react";
import { logVoiceEvent } from "@/lib/voice/logger";
import {
  createInitialVoiceState,
  isProviderSwitchAllowed,
  SWITCH_LOCKED_MESSAGE,
  voiceReducer,
} from "@/lib/voice/stateMachine";
import type {
  ProviderAvailability,
  VoiceAdapterCallbacks,
  VoiceProviderAdapter,
  VoiceProviderId,
  VoiceState,
} from "@/lib/voice/types";
import { VapiVoiceAdapter } from "@/lib/voice/adapters/vapiAdapter";
import { LiveKitVoiceAdapter } from "@/lib/voice/adapters/livekitAdapter";

const PREFERENCE_KEY = "10xresort-voice-provider";

interface VoiceContextValue {
  state: VoiceState;
  canSwitchProvider: boolean;
  avatarVideoTrack: MediaStreamTrack | null;
  selectProvider: (provider: VoiceProviderId) => Promise<boolean>;
  startConversation: () => Promise<void>;
  stopConversation: () => Promise<void>;
  toggleMute: () => Promise<void>;
  sendTextMessage: (text: string) => Promise<void>;
  toggleAvatar: () => Promise<void>;
  resetConversation: () => Promise<void>;
  clearError: () => void;
}

const VoiceProviderContext = createContext<VoiceContextValue | null>(null);

export function VoiceProviderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(voiceReducer, undefined, () =>
    createInitialVoiceState()
  );
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const vapiAdapterRef = useRef<VapiVoiceAdapter | null>(null);
  const livekitAdapterRef = useRef<LiveKitVoiceAdapter | null>(null);
  const activeAdapterRef = useRef<VoiceProviderAdapter | null>(null);
  const epochCounterRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const beySessionIdRef = useRef<string | null>(null);

  const [avatarVideoTrack, setAvatarVideoTrack] =
    useState<MediaStreamTrack | null>(null);

  const disposeAllAdapters = useCallback(async () => {
    logVoiceEvent("[VoiceProvider]", "cleanup_start");
    const tasks: Promise<void>[] = [];
    if (vapiAdapterRef.current) tasks.push(vapiAdapterRef.current.dispose());
    if (livekitAdapterRef.current)
      tasks.push(livekitAdapterRef.current.dispose());
    activeAdapterRef.current = null;
    await Promise.allSettled(tasks);
    setAvatarVideoTrack(null);
    logVoiceEvent("[VoiceProvider]", "cleanup_completed");
  }, []);

  const stopBeyondPresenceSession = useCallback(async () => {
    const sid = beySessionIdRef.current;
    beySessionIdRef.current = null;
    setAvatarVideoTrack(null);
    if (sid) {
      logVoiceEvent("[BeyondPresence]", "session_stopping");
      try {
        await fetch(
          `/api/beyond-presence/session?sessionId=${encodeURIComponent(sid)}`,
          { method: "DELETE" }
        );
      } catch {
        // Best-effort cleanup
      }
    }
    logVoiceEvent("[BeyondPresence]", "avatar_deactivated");
  }, []);

  const startBeyondPresenceSession = useCallback(
    async (provider: VoiceProviderId, roomName: string | null) => {
      if (!stateRef.current.availability.beyondPresence) {
        const msg =
          "Beyond Presence credentials (BEY_API_KEY, BEY_AVATAR_ID) are not configured on the server.";
        logVoiceEvent("[BeyondPresence]", "missing_configuration", { msg }, "warn");
        dispatch({ type: "SET_AVATAR_STATUS", status: "error", error: msg });
        return;
      }

      if (provider !== "livekit" || !roomName) {
        const msg =
          provider === "vapi"
            ? "Beyond Presence video streaming requires a LiveKit media bridge when using Vapi. Switch to LiveKit (when idle) or configure a LiveKit-Beyond Presence bridge."
            : "Start a LiveKit conversation to connect the Beyond Presence avatar video stream.";
        logVoiceEvent("[BeyondPresence]", "awaiting_room_bridge", { provider });
        dispatch({ type: "SET_AVATAR_STATUS", status: "error", error: msg });
        return;
      }

      dispatch({ type: "SET_AVATAR_STATUS", status: "connecting", error: null });
      logVoiceEvent("[BeyondPresence]", "session_request_start", { provider });

      try {
        const res = await fetch("/api/beyond-presence/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ provider, roomName }),
        });
        const data = (await res.json()) as {
          sessionId?: string;
          error?: string;
        };

        if (!res.ok) {
          const errMsg =
            data.error || "Unable to initialize Beyond Presence avatar session.";
          logVoiceEvent(
            "[BeyondPresence]",
            "session_request_failed",
            { error: errMsg },
            "error"
          );
          dispatch({ type: "SET_AVATAR_STATUS", status: "error", error: errMsg });
          return;
        }

        beySessionIdRef.current = data.sessionId ?? null;
        dispatch({ type: "SET_AVATAR_STATUS", status: "active", error: null });
        logVoiceEvent("[BeyondPresence]", "avatar_activated");
      } catch (err) {
        const errMsg =
          err instanceof Error
            ? err.message
            : "Beyond Presence connection failed.";
        logVoiceEvent(
          "[BeyondPresence]",
          "session_error",
          { error: errMsg },
          "error"
        );
        dispatch({ type: "SET_AVATAR_STATUS", status: "error", error: errMsg });
      }
    },
    []
  );

  // Load safe server availability + persisted browser preference (does NOT start mic or SDKs)
  useEffect(() => {
    let cancelled = false;

    async function loadConfig() {
      let persisted: VoiceProviderId | null = null;
      try {
        const saved = localStorage.getItem(PREFERENCE_KEY);
        if (saved === "vapi" || saved === "livekit") {
          persisted = saved;
        }
        logVoiceEvent("[VoiceProvider]", "preference_loaded", {
          persisted: persisted ?? "none",
        });
      } catch {
        // Ignore storage errors
      }

      const fallbackVapi = Boolean(
        process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY?.trim() &&
          process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID?.trim()
      );

      let availability: ProviderAvailability = {
        vapi: fallbackVapi,
        livekit: false,
        beyondPresence: false,
        livekitAgentName: "Carmelia_AI",
      };

      try {
        const res = await fetch("/api/voice-config", { cache: "no-store" });
        if (res.ok) {
          availability = (await res.json()) as ProviderAvailability;
        }
      } catch {
        // Keep safe defaults
      }

      if (!cancelled) {
        dispatch({
          type: "SET_AVAILABILITY",
          availability,
          persistedPreference: persisted,
        });
        logVoiceEvent("[VoiceProvider]", "availability_resolved", {
          vapi: availability.vapi,
          livekit: availability.livekit,
          beyondPresence: availability.beyondPresence,
        });
      }
    }

    void loadConfig();
    return () => {
      cancelled = true;
    };
  }, []);

  // Ensure microphone and sessions are always released on page close/unmount
  useEffect(() => {
    const onPageHide = () => {
      void disposeAllAdapters();
      void stopBeyondPresenceSession();
    };
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      void disposeAllAdapters();
      void stopBeyondPresenceSession();
    };
  }, [disposeAllAdapters, stopBeyondPresenceSession]);

  const selectProvider = useCallback(
    async (provider: VoiceProviderId): Promise<boolean> => {
      logVoiceEvent("[VoiceProvider]", "switch_requested", { target: provider });

      if (isTransitioningRef.current || !isProviderSwitchAllowed(stateRef.current)) {
        logVoiceEvent(
          "[VoiceProvider]",
          "switch_blocked",
          {
            reason: SWITCH_LOCKED_MESSAGE,
            activeProvider: stateRef.current.activeProvider,
            avatarStatus: stateRef.current.avatarStatus,
          },
          "warn"
        );
        dispatch({ type: "SELECT_PROVIDER_REQUEST", provider });
        return false;
      }

      if (!stateRef.current.availability[provider]) {
        logVoiceEvent(
          "[VoiceProvider]",
          "switch_rejected_unconfigured",
          { target: provider },
          "warn"
        );
        dispatch({ type: "SELECT_PROVIDER_REQUEST", provider });
        return false;
      }

      if (stateRef.current.selectedProvider === provider) {
        return true;
      }

      isTransitioningRef.current = true;
      try {
        await disposeAllAdapters();
        dispatch({ type: "SELECT_PROVIDER_REQUEST", provider });
        try {
          localStorage.setItem(PREFERENCE_KEY, provider);
        } catch {
          // Ignore storage error
        }
        logVoiceEvent("[VoiceProvider]", "switch_completed", {
          selectedProvider: provider,
        });
        return true;
      } finally {
        isTransitioningRef.current = false;
      }
    },
    [disposeAllAdapters]
  );

  const startConversation = useCallback(async () => {
    const current = stateRef.current;
    if (isTransitioningRef.current || current.activeProvider !== null) {
      return;
    }

    const provider = current.selectedProvider;
    if (!current.availability[provider]) {
      const msg = `${
        provider === "vapi" ? "Vapi" : "LiveKit"
      } is not configured in this environment. Check Settings or environment variables.`;
      dispatch({
        type: "SESSION_ERROR",
        epoch: current.sessionEpoch,
        error: msg,
      });
      return;
    }

    isTransitioningRef.current = true;
    await disposeAllAdapters();

    epochCounterRef.current += 1;
    const epoch = epochCounterRef.current;

    dispatch({ type: "SESSION_STARTING", provider, epoch });
    logVoiceEvent("[VoiceProvider]", "conversation_starting", {
      provider,
      epoch,
      avatarEnabled: current.avatarEnabled,
    });

    if (!vapiAdapterRef.current) vapiAdapterRef.current = new VapiVoiceAdapter();
    if (!livekitAdapterRef.current)
      livekitAdapterRef.current = new LiveKitVoiceAdapter();

    const adapter: VoiceProviderAdapter =
      provider === "vapi" ? vapiAdapterRef.current : livekitAdapterRef.current;
    activeAdapterRef.current = adapter;

    const callbacks: VoiceAdapterCallbacks = {
      epoch,
      onConnectionChange: (cbEpoch, status) => {
        dispatch({ type: "CONNECTION_CHANGED", epoch: cbEpoch, status });
        if (status === "idle") {
          activeAdapterRef.current = null;
        }
      },
      onConversationChange: (cbEpoch, status) => {
        dispatch({ type: "CONVERSATION_CHANGED", epoch: cbEpoch, status });
      },
      onTranscript: (cbEpoch, message) => {
        dispatch({
          type: "TRANSCRIPT_RECEIVED",
          epoch: cbEpoch,
          message,
          timestamp: Date.now(),
        });
      },
      onMuteChange: (cbEpoch, muted) => {
        dispatch({ type: "MUTE_CHANGED", epoch: cbEpoch, muted });
      },
      onAvatarVideoTrack: (cbEpoch, track) => {
        if (epochCounterRef.current !== cbEpoch) return;
        setAvatarVideoTrack(track);
        if (track && stateRef.current.avatarEnabled) {
          dispatch({ type: "SET_AVATAR_STATUS", status: "active", error: null });
        }
      },
      onError: (cbEpoch, message) => {
        dispatch({ type: "SESSION_ERROR", epoch: cbEpoch, error: message });
        activeAdapterRef.current = null;
      },
    };

    try {
      await adapter.start(callbacks, { enableAvatar: current.avatarEnabled });
      if (
        current.avatarEnabled &&
        provider === "livekit" &&
        livekitAdapterRef.current
      ) {
        await startBeyondPresenceSession(
          provider,
          livekitAdapterRef.current.getRoomName()
        );
      } else if (current.avatarEnabled && provider === "vapi") {
        await startBeyondPresenceSession("vapi", null);
      }
    } catch (err) {
      const errMsg =
        err instanceof Error ? err.message : "Unable to start conversation.";
      if (stateRef.current.avatarEnabled) {
        dispatch({
          type: "SET_AVATAR_STATUS",
          status: "error",
          error: errMsg,
        });
      }
      dispatch({ type: "SESSION_ERROR", epoch, error: errMsg });
      activeAdapterRef.current = null;
    } finally {
      isTransitioningRef.current = false;
    }
  }, [disposeAllAdapters, startBeyondPresenceSession]);

  const stopConversation = useCallback(async () => {
    isTransitioningRef.current = true;
    const epoch = epochCounterRef.current;
    dispatch({ type: "CONNECTION_CHANGED", epoch, status: "disconnecting" });
    try {
      await disposeAllAdapters();
      if (beySessionIdRef.current) {
        await stopBeyondPresenceSession();
        if (stateRef.current.avatarEnabled) {
          dispatch({ type: "SET_AVATAR_ENABLED", enabled: false });
        }
      }
      dispatch({ type: "SESSION_ENDED", epoch });
      logVoiceEvent("[VoiceProvider]", "conversation_ended", { epoch });
    } finally {
      isTransitioningRef.current = false;
    }
  }, [disposeAllAdapters, stopBeyondPresenceSession]);

  const toggleMute = useCallback(async () => {
    const adapter = activeAdapterRef.current;
    if (!adapter) return;
    const nextMuted = !stateRef.current.isMuted;
    await adapter.setMuted(nextMuted);
    dispatch({
      type: "MUTE_CHANGED",
      epoch: stateRef.current.sessionEpoch,
      muted: nextMuted,
    });
  }, []);

  const sendTextMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const current = stateRef.current;
    const adapter = activeAdapterRef.current;

    if (!adapter || current.connectionStatus !== "connected") {
      dispatch({
        type: "TRANSCRIPT_RECEIVED",
        epoch: current.sessionEpoch,
        timestamp: Date.now(),
        message: {
          id: `sys-${Date.now()}`,
          role: "system",
          text: `Start a ${
            current.selectedProvider === "vapi" ? "Vapi" : "LiveKit"
          } voice conversation first to speak or send messages to 10xResort.Ai.`,
          isFinal: true,
        },
      });
      return;
    }

    if (current.activeProvider === "livekit") {
      // Echo local user chat message immediately for LiveKit lk.chat
      dispatch({
        type: "TRANSCRIPT_RECEIVED",
        epoch: current.sessionEpoch,
        timestamp: Date.now(),
        message: {
          id: `usr-chat-${Date.now()}`,
          role: "user",
          text: trimmed,
          isFinal: true,
          provider: "livekit",
        },
      });
    }

    try {
      await adapter.sendText(trimmed);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to send message.";
      dispatch({
        type: "SESSION_ERROR",
        epoch: current.sessionEpoch,
        error: msg,
      });
    }
  }, []);

  const toggleAvatar = useCallback(async () => {
    const current = stateRef.current;
    const nextEnabled = !current.avatarEnabled;

    if (!nextEnabled) {
      dispatch({ type: "SET_AVATAR_ENABLED", enabled: false });
      await stopBeyondPresenceSession();
      return;
    }

    dispatch({ type: "SET_AVATAR_ENABLED", enabled: true });
    const activeProv = current.activeProvider ?? current.selectedProvider;
    const lkRoomName =
      activeProv === "livekit"
        ? livekitAdapterRef.current?.getRoomName() ?? null
        : null;

    await startBeyondPresenceSession(activeProv, lkRoomName);
  }, [startBeyondPresenceSession, stopBeyondPresenceSession]);

  const clearError = useCallback(() => {
    dispatch({ type: "CLEAR_ERROR" });
  }, []);

  const resetConversation = useCallback(async () => {
    isTransitioningRef.current = true;
    const nextEpoch = (epochCounterRef.current += 1);
    try {
      await disposeAllAdapters();
      if (beySessionIdRef.current) {
        await stopBeyondPresenceSession();
      }
      dispatch({ type: "RESET_CONVERSATION", epoch: nextEpoch });
      logVoiceEvent("[VoiceProvider]", "conversation_reset", { epoch: nextEpoch });
    } finally {
      isTransitioningRef.current = false;
    }
  }, [disposeAllAdapters, stopBeyondPresenceSession]);

  return (
    <VoiceProviderContext.Provider
      value={{
        state,
        canSwitchProvider: isProviderSwitchAllowed(state),
        avatarVideoTrack,
        selectProvider,
        startConversation,
        stopConversation,
        toggleMute,
        sendTextMessage,
        toggleAvatar,
        resetConversation,
        clearError,
      }}
    >
      {children}
    </VoiceProviderContext.Provider>
  );
}

export function useVoiceConcierge(): VoiceContextValue {
  const ctx = useContext(VoiceProviderContext);
  if (!ctx) {
    throw new Error(
      "useVoiceConcierge must be used within a VoiceProviderProvider."
    );
  }
  return ctx;
}
