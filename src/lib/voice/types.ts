export type VoiceProviderId = "vapi" | "livekit";

export type ConnectionLifecycle =
  | "idle"
  | "connecting"
  | "connected"
  | "reconnecting"
  | "disconnecting"
  | "error";

export type ConversationLifecycle =
  | "idle"
  | "listening"
  | "processing"
  | "speaking";

export type AvatarLifecycle =
  | "disabled"
  | "connecting"
  | "active"
  | "error";

export interface ProviderAvailability {
  vapi: boolean;
  livekit: boolean;
  beyondPresence: boolean;
  livekitAgentName: string;
}

export interface NormalizedTranscriptMessage {
  id: string;
  role: "user" | "assistant" | "system";
  text: string;
  isFinal: boolean;
  interrupted?: boolean;
  provider?: VoiceProviderId;
  segmentId?: string;
  timestamp: number;
}

export interface VoiceState {
  selectedProvider: VoiceProviderId;
  activeProvider: VoiceProviderId | null;
  availability: ProviderAvailability;
  availabilityLoaded: boolean;
  connectionStatus: ConnectionLifecycle;
  conversationStatus: ConversationLifecycle;
  isMuted: boolean;
  avatarEnabled: boolean;
  avatarStatus: AvatarLifecycle;
  avatarError: string | null;
  error: string | null;
  switchBlockedReason: string | null;
  sessionEpoch: number;
  messages: NormalizedTranscriptMessage[];
}

export interface VoiceAdapterCallbacks {
  epoch: number;
  onConnectionChange: (epoch: number, status: ConnectionLifecycle) => void;
  onConversationChange: (epoch: number, status: ConversationLifecycle) => void;
  onTranscript: (
    epoch: number,
    message: Omit<NormalizedTranscriptMessage, "timestamp">
  ) => void;
  onMuteChange: (epoch: number, muted: boolean) => void;
  onAvatarVideoTrack?: (epoch: number, track: MediaStreamTrack | null) => void;
  onError: (epoch: number, message: string) => void;
}

export interface VoiceProviderAdapter {
  readonly id: VoiceProviderId;
  start: (callbacks: VoiceAdapterCallbacks, options?: { enableAvatar?: boolean }) => Promise<void>;
  stop: () => Promise<void>;
  setMuted: (muted: boolean) => Promise<void>;
  sendText: (text: string) => Promise<void>;
  dispose: () => Promise<void>;
}
