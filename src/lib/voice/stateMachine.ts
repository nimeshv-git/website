import type {
  AvatarLifecycle,
  ConnectionLifecycle,
  ConversationLifecycle,
  NormalizedTranscriptMessage,
  ProviderAvailability,
  VoiceProviderId,
  VoiceState,
} from "./types";

export const SWITCH_LOCKED_MESSAGE =
  "Finish the current conversation and close the active avatar session before switching providers.";

export function resolveDefaultProvider(
  availability: ProviderAvailability
): VoiceProviderId {
  // Vapi is the mandatory default for first-time visitors when configured and available
  if (availability.vapi) return "vapi";
  if (availability.livekit) return "livekit";
  return "vapi";
}

export function createInitialVoiceState(
  availability: ProviderAvailability = {
    vapi: false,
    livekit: false,
    beyondPresence: false,
    livekitAgentName: "Carmelia_AI",
  }
): VoiceState {
  return {
    selectedProvider: resolveDefaultProvider(availability),
    activeProvider: null,
    availability,
    availabilityLoaded: false,
    connectionStatus: "idle",
    conversationStatus: "idle",
    isMuted: false,
    avatarEnabled: false,
    avatarStatus: "disabled",
    avatarError: null,
    error: null,
    switchBlockedReason: null,
    sessionEpoch: 0,
    messages: [],
  };
}

export function isSessionBusy(state: VoiceState): boolean {
  return (
    state.activeProvider !== null ||
    (state.connectionStatus !== "idle" && state.connectionStatus !== "error") ||
    state.conversationStatus !== "idle"
  );
}

export function isAvatarBusy(state: VoiceState): boolean {
  return (
    state.avatarEnabled ||
    state.avatarStatus === "connecting" ||
    state.avatarStatus === "active"
  );
}

export function isProviderSwitchAllowed(state: VoiceState): boolean {
  return !isSessionBusy(state) && !isAvatarBusy(state);
}

export type VoiceAction =
  | {
      type: "SET_AVAILABILITY";
      availability: ProviderAvailability;
      persistedPreference: VoiceProviderId | null;
    }
  | { type: "SELECT_PROVIDER_REQUEST"; provider: VoiceProviderId }
  | { type: "CLEAR_SWITCH_BLOCK" }
  | { type: "SESSION_STARTING"; provider: VoiceProviderId; epoch: number }
  | { type: "CONNECTION_CHANGED"; epoch: number; status: ConnectionLifecycle }
  | { type: "CONVERSATION_CHANGED"; epoch: number; status: ConversationLifecycle }
  | { type: "MUTE_CHANGED"; epoch: number; muted: boolean }
  | {
      type: "TRANSCRIPT_RECEIVED";
      epoch: number;
      message: Omit<NormalizedTranscriptMessage, "timestamp">;
      timestamp: number;
    }
  | { type: "SESSION_ERROR"; epoch: number; error: string }
  | { type: "SESSION_ENDED"; epoch: number }
  | { type: "SET_AVATAR_ENABLED"; enabled: boolean }
  | { type: "SET_AVATAR_STATUS"; status: AvatarLifecycle; error?: string | null }
  | { type: "CLEAR_ERROR" }
  | { type: "RESET_CONVERSATION"; epoch: number };

export function voiceReducer(state: VoiceState, action: VoiceAction): VoiceState {
  switch (action.type) {
    case "SET_AVAILABILITY": {
      const { availability, persistedPreference } = action;
      let nextSelected = state.selectedProvider;

      if (!isSessionBusy(state)) {
        if (persistedPreference && availability[persistedPreference]) {
          nextSelected = persistedPreference;
        } else {
          nextSelected = resolveDefaultProvider(availability);
        }
      }

      return {
        ...state,
        availability,
        availabilityLoaded: true,
        selectedProvider: nextSelected,
      };
    }

    case "SELECT_PROVIDER_REQUEST": {
      if (!isProviderSwitchAllowed(state)) {
        return {
          ...state,
          switchBlockedReason: SWITCH_LOCKED_MESSAGE,
        };
      }
      if (!state.availability[action.provider]) {
        return {
          ...state,
          switchBlockedReason: `${
            action.provider === "vapi" ? "Vapi" : "LiveKit"
          } is not configured in this environment.`,
        };
      }
      const isSwitching = action.provider !== state.selectedProvider;
      return {
        ...state,
        selectedProvider: action.provider,
        switchBlockedReason: null,
        error: null,
        messages: isSwitching ? [] : state.messages,
      };
    }

    case "CLEAR_SWITCH_BLOCK":
      return { ...state, switchBlockedReason: null };

    case "SESSION_STARTING":
      return {
        ...state,
        activeProvider: action.provider,
        sessionEpoch: action.epoch,
        connectionStatus: "connecting",
        conversationStatus: "idle",
        isMuted: false,
        error: null,
        switchBlockedReason: null,
      };

    case "CONNECTION_CHANGED": {
      if (action.epoch !== state.sessionEpoch) return state;
      if (action.status === "idle") {
        return {
          ...state,
          activeProvider: null,
          connectionStatus: "idle",
          conversationStatus: "idle",
          isMuted: false,
        };
      }
      return {
        ...state,
        connectionStatus: action.status,
        conversationStatus:
          action.status === "connected" && state.conversationStatus === "idle"
            ? "listening"
            : state.conversationStatus,
      };
    }

    case "CONVERSATION_CHANGED": {
      if (action.epoch !== state.sessionEpoch) return state;
      // Preserve partial assistant response if interrupted (transition speaking -> listening)
      let nextMessages = state.messages;
      if (
        state.conversationStatus === "speaking" &&
        action.status === "listening" &&
        nextMessages.length > 0
      ) {
        const last = nextMessages[nextMessages.length - 1];
        if (last.role === "assistant" && !last.isFinal) {
          nextMessages = [
            ...nextMessages.slice(0, -1),
            { ...last, isFinal: true, interrupted: true },
          ];
        }
      }
      return {
        ...state,
        conversationStatus: action.status,
        messages: nextMessages,
      };
    }

    case "MUTE_CHANGED":
      if (action.epoch !== state.sessionEpoch) return state;
      return { ...state, isMuted: action.muted };

    case "TRANSCRIPT_RECEIVED": {
      if (action.epoch !== state.sessionEpoch) return state;
      const incoming = action.message;
      const existingIdx = state.messages.findIndex(
        (m) =>
          m.id === incoming.id ||
          (incoming.segmentId &&
            m.segmentId === incoming.segmentId &&
            m.role === incoming.role)
      );

      const nextMsg: NormalizedTranscriptMessage = {
        ...incoming,
        timestamp: action.timestamp,
      };

      if (existingIdx >= 0) {
        const prevMsg = state.messages[existingIdx];
        // Prevent duplicate final message overwrite with identical text
        if (prevMsg.isFinal && prevMsg.text === nextMsg.text) {
          return state;
        }
        const updated = [...state.messages];
        updated[existingIdx] = nextMsg;
        return { ...state, messages: updated };
      }

      // Deduplicate consecutive identical final transcripts
      const last = state.messages[state.messages.length - 1];
      if (
        last &&
        last.role === nextMsg.role &&
        last.isFinal &&
        nextMsg.isFinal &&
        last.text.trim() === nextMsg.text.trim()
      ) {
        return state;
      }

      return {
        ...state,
        messages: [...state.messages, nextMsg],
      };
    }

    case "SESSION_ERROR":
      if (action.epoch !== state.sessionEpoch) return state;
      return {
        ...state,
        activeProvider: null,
        connectionStatus: "error",
        conversationStatus: "idle",
        isMuted: false,
        error: action.error,
      };

    case "SESSION_ENDED":
      if (action.epoch !== state.sessionEpoch) return state;
      return {
        ...state,
        activeProvider: null,
        connectionStatus: "idle",
        conversationStatus: "idle",
        isMuted: false,
      };

    case "SET_AVATAR_ENABLED":
      return {
        ...state,
        avatarEnabled: action.enabled,
        avatarStatus: action.enabled ? "connecting" : "disabled",
        avatarError: action.enabled ? null : null,
      };

    case "SET_AVATAR_STATUS":
      return {
        ...state,
        avatarStatus: action.status,
        avatarError: action.error ?? null,
      };

    case "CLEAR_ERROR":
      return {
        ...state,
        error: null,
        avatarError: null,
        connectionStatus:
          state.connectionStatus === "error" ? "idle" : state.connectionStatus,
      };

    case "RESET_CONVERSATION":
      return {
        ...state,
        activeProvider: null,
        connectionStatus: "idle",
        conversationStatus: "idle",
        isMuted: false,
        error: null,
        switchBlockedReason: null,
        sessionEpoch: action.epoch,
        messages: [],
      };

    default:
      return state;
  }
}
