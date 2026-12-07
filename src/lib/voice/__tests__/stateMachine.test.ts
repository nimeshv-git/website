import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createInitialVoiceState,
  isProviderSwitchAllowed,
  resolveDefaultProvider,
  SWITCH_LOCKED_MESSAGE,
  voiceReducer,
} from "../stateMachine.ts";

const BOTH_AVAILABLE = {
  vapi: true,
  livekit: true,
  beyondPresence: false,
  livekitAgentName: "Carmelia_AI",
};

describe("Voice Provider State Machine", () => {
  it("selects Vapi as default provider when both Vapi and LiveKit are available", () => {
    assert.equal(resolveDefaultProvider(BOTH_AVAILABLE), "vapi");

    const initial = createInitialVoiceState();
    const loaded = voiceReducer(initial, {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: null,
    });
    assert.equal(loaded.selectedProvider, "vapi");
    assert.equal(loaded.activeProvider, null);
    assert.equal(loaded.avatarEnabled, false);
    assert.equal(loaded.avatarStatus, "disabled");
  });

  it("allows provider switching only when completely idle and avatar disabled, and clears previous messages", () => {
    let state = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: null,
    });
    state = voiceReducer(state, {
      type: "TRANSCRIPT_RECEIVED",
      epoch: 0,
      timestamp: 123,
      message: {
        id: "old-msg",
        role: "user",
        text: "Previous Vapi question",
        isFinal: true,
      },
    });
    assert.equal(state.messages.length, 1);
    assert.equal(isProviderSwitchAllowed(state), true);

    state = voiceReducer(state, {
      type: "SELECT_PROVIDER_REQUEST",
      provider: "livekit",
    });
    assert.equal(state.selectedProvider, "livekit");
    assert.equal(state.activeProvider, null);
    assert.equal(state.switchBlockedReason, null);
    assert.equal(state.messages.length, 0);
  });

  it("blocks provider switching during active or connecting voice session", () => {
    let state = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: null,
    });
    state = voiceReducer(state, {
      type: "SESSION_STARTING",
      provider: "vapi",
      epoch: 1,
    });
    assert.equal(isProviderSwitchAllowed(state), false);

    const blocked = voiceReducer(state, {
      type: "SELECT_PROVIDER_REQUEST",
      provider: "livekit",
    });
    assert.equal(blocked.selectedProvider, "vapi");
    assert.equal(blocked.activeProvider, "vapi");
    assert.equal(blocked.switchBlockedReason, SWITCH_LOCKED_MESSAGE);
  });

  it("blocks provider switching while avatar interaction is active", () => {
    let state = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: null,
    });
    state = voiceReducer(state, { type: "SET_AVATAR_ENABLED", enabled: true });
    assert.equal(isProviderSwitchAllowed(state), false);

    const blocked = voiceReducer(state, {
      type: "SELECT_PROVIDER_REQUEST",
      provider: "livekit",
    });
    assert.equal(blocked.selectedProvider, "vapi");
    assert.equal(blocked.switchBlockedReason, SWITCH_LOCKED_MESSAGE);
  });

  it("ignores stale callbacks from an older session epoch", () => {
    let state = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: null,
    });
    state = voiceReducer(state, {
      type: "SESSION_STARTING",
      provider: "livekit",
      epoch: 2,
    });

    // Stale Vapi callback from epoch 1 must be ignored
    const afterStale = voiceReducer(state, {
      type: "SESSION_ERROR",
      epoch: 1,
      error: "Stale Vapi error",
    });
    assert.equal(afterStale.activeProvider, "livekit");
    assert.equal(afterStale.error, null);
    assert.equal(afterStale.connectionStatus, "connecting");
  });

  it("preserves partial assistant response and marks it interrupted on barge-in", () => {
    let state = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: null,
    });
    state = voiceReducer(state, {
      type: "SESSION_STARTING",
      provider: "vapi",
      epoch: 1,
    });
    state = voiceReducer(state, {
      type: "CONNECTION_CHANGED",
      epoch: 1,
      status: "connected",
    });
    state = voiceReducer(state, {
      type: "CONVERSATION_CHANGED",
      epoch: 1,
      status: "speaking",
    });
    state = voiceReducer(state, {
      type: "TRANSCRIPT_RECEIVED",
      epoch: 1,
      timestamp: 1000,
      message: {
        id: "seg-1",
        segmentId: "seg-1",
        role: "assistant",
        text: "Our Luxury Tree House starts at",
        isFinal: false,
      },
    });

    // User interrupts -> assistant speaking transitions back to listening
    state = voiceReducer(state, {
      type: "CONVERSATION_CHANGED",
      epoch: 1,
      status: "listening",
    });

    const lastMsg = state.messages[state.messages.length - 1];
    assert.equal(lastMsg.text, "Our Luxury Tree House starts at");
    assert.equal(lastMsg.isFinal, true);
    assert.equal(lastMsg.interrupted, true);
  });

  it("does not silently fall back from LiveKit to Vapi on LiveKit error", () => {
    let state = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: "livekit",
    });
    assert.equal(state.selectedProvider, "livekit");

    state = voiceReducer(state, {
      type: "SESSION_STARTING",
      provider: "livekit",
      epoch: 1,
    });
    state = voiceReducer(state, {
      type: "SESSION_ERROR",
      epoch: 1,
      error: "LiveKit connection failed",
    });

    assert.equal(state.selectedProvider, "livekit");
    assert.equal(state.activeProvider, null);
    assert.equal(state.connectionStatus, "error");
    assert.equal(state.error, "LiveKit connection failed");
    assert.equal(isProviderSwitchAllowed(state), true);

    const switched = voiceReducer(state, {
      type: "SELECT_PROVIDER_REQUEST",
      provider: "vapi",
    });
    assert.equal(switched.selectedProvider, "vapi");
    assert.equal(switched.switchBlockedReason, null);
  });

  it("blocks provider switching across all active, reconnecting, speaking, processing, disconnecting, and avatar states", () => {
    const base = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: null,
    });

    const connStates = [
      "connecting",
      "reconnecting",
      "connected",
      "disconnecting",
    ] as const;
    for (const status of connStates) {
      let s = voiceReducer(base, {
        type: "SESSION_STARTING",
        provider: "vapi",
        epoch: 1,
      });
      s = voiceReducer(s, { type: "CONNECTION_CHANGED", epoch: 1, status });
      assert.equal(
        isProviderSwitchAllowed(s),
        false,
        `Expected switch locked during connectionStatus=${status}`
      );
    }

    const convStates = ["listening", "processing", "speaking"] as const;
    for (const status of convStates) {
      let s = voiceReducer(base, {
        type: "SESSION_STARTING",
        provider: "vapi",
        epoch: 1,
      });
      s = voiceReducer(s, { type: "CONVERSATION_CHANGED", epoch: 1, status });
      assert.equal(
        isProviderSwitchAllowed(s),
        false,
        `Expected switch locked during conversationStatus=${status}`
      );
    }

    const avatarStates = ["connecting", "active"] as const;
    for (const status of avatarStates) {
      const s = voiceReducer(base, {
        type: "SET_AVATAR_STATUS",
        status,
        error: null,
      });
      assert.equal(
        isProviderSwitchAllowed(s),
        false,
        `Expected switch locked during avatarStatus=${status}`
      );
    }
  });

  it("blocks selecting an unconfigured provider when availability is false", () => {
    const onlyVapi = {
      vapi: true,
      livekit: false,
      beyondPresence: false,
      livekitAgentName: "Carmelia_AI",
    };
    const state = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: onlyVapi,
      persistedPreference: null,
    });
    const next = voiceReducer(state, {
      type: "SELECT_PROVIDER_REQUEST",
      provider: "livekit",
    });
    assert.equal(next.selectedProvider, "vapi");
    assert.ok(next.switchBlockedReason?.includes("not configured"));
  });

  it("ignores all stale epoch callbacks (connection, conversation, transcript, mute, ended)", () => {
    let state = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: null,
    });
    state = voiceReducer(state, {
      type: "SESSION_STARTING",
      provider: "livekit",
      epoch: 3,
    });
    const initialMsgCount = state.messages.length;

    const staleActions = [
      { type: "CONNECTION_CHANGED", epoch: 2, status: "connected" },
      { type: "CONVERSATION_CHANGED", epoch: 2, status: "speaking" },
      {
        type: "TRANSCRIPT_RECEIVED",
        epoch: 2,
        timestamp: 100,
        message: { id: "s", role: "assistant", text: "stale", isFinal: true },
      },
      { type: "MUTE_CHANGED", epoch: 2, muted: true },
      { type: "SESSION_ENDED", epoch: 2 },
    ] as const;

    for (const action of staleActions) {
      state = voiceReducer(state, action);
    }

    assert.equal(state.activeProvider, "livekit");
    assert.equal(state.connectionStatus, "connecting");
    assert.equal(state.conversationStatus, "idle");
    assert.equal(state.messages.length, initialMsgCount);
    assert.equal(state.isMuted, false);
  });

  it("resets conversation history and session state while preserving selected provider", () => {
    let state = voiceReducer(createInitialVoiceState(), {
      type: "SET_AVAILABILITY",
      availability: BOTH_AVAILABLE,
      persistedPreference: "livekit",
    });
    state = voiceReducer(state, {
      type: "SESSION_STARTING",
      provider: "livekit",
      epoch: 1,
    });
    state = voiceReducer(state, {
      type: "TRANSCRIPT_RECEIVED",
      epoch: 1,
      timestamp: 500,
      message: { id: "u1", role: "user", text: "Hello", isFinal: true },
    });
    assert.equal(state.messages.length, 1);

    state = voiceReducer(state, { type: "RESET_CONVERSATION", epoch: 2 });
    assert.equal(state.messages.length, 0);
    assert.equal(state.selectedProvider, "livekit");
    assert.equal(state.activeProvider, null);
    assert.equal(state.connectionStatus, "idle");
    assert.equal(state.conversationStatus, "idle");
    assert.equal(state.sessionEpoch, 2);
  });
});
