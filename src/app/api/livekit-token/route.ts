import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { AccessToken } from "livekit-server-sdk";
import { RoomAgentDispatch, RoomConfiguration } from "@livekit/protocol";

// Lightweight per-IP sliding window rate limiter (abuse protection).
// NOTE: On Vercel serverless deployments, this in-memory Map is scoped per warm
// function instance and is not shared across concurrent instances or cold starts.
// Configure a shared store (e.g., Upstash Redis / Vercel KV) if strict global
// rate limiting across all edge/serverless instances is required.
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 15;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  const livekitUrl = process.env.LIVEKIT_URL?.trim();
  const apiKey = process.env.LIVEKIT_API_KEY?.trim();
  const apiSecret = process.env.LIVEKIT_API_SECRET?.trim();
  const agentName = process.env.LIVEKIT_AGENT_NAME?.trim() || "Carmelia_AI";

  if (!livekitUrl || !apiKey || !apiSecret) {
    return NextResponse.json(
      {
        error:
          "LiveKit server credentials (LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET) are not configured.",
      },
      { status: 503 }
    );
  }

  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many token requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  let enableAvatar = false;
  try {
    const body = await req.json();
    if (body && typeof body === "object" && typeof body.enableAvatar === "boolean") {
      enableAvatar = body.enableAvatar;
    }
  } catch {
    // Allow empty body with safe defaults
  }

  // Always generate opaque server-controlled room & identity (no PII, no client override)
  const roomName = `ch-voice-${randomUUID()}`;
  const identity = `guest-${randomUUID()}`;

  try {
    const at = new AccessToken(apiKey, apiSecret, {
      identity,
      name: "Resort Guest",
      ttl: "10m",
    });

    at.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    at.roomConfig = new RoomConfiguration({
      agents: [
        new RoomAgentDispatch({
          agentName,
          metadata: JSON.stringify({
            source: "10xresort-web",
            avatarRequested: enableAvatar,
          }),
        }),
      ],
    });

    const token = await at.toJwt();

    return NextResponse.json(
      {
        url: livekitUrl,
        token,
        roomName,
        agentName,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (err) {
    console.error("[LiveKit] Failed to mint access token:", err);
    return NextResponse.json(
      { error: "Unable to create LiveKit session token." },
      { status: 500 }
    );
  }
}
