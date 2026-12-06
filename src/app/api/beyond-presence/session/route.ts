import { NextRequest, NextResponse } from "next/server";
import { AccessToken } from "livekit-server-sdk";

const ROOM_NAME_PATTERN = /^ch-voice-[a-f0-9-]{36}$/;

export async function POST(req: NextRequest) {
  const beyApiKey = process.env.BEY_API_KEY?.trim();
  const beyAvatarId = process.env.BEY_AVATAR_ID?.trim();
  const livekitUrl = process.env.LIVEKIT_URL?.trim();
  const livekitApiKey = process.env.LIVEKIT_API_KEY?.trim();
  const livekitApiSecret = process.env.LIVEKIT_API_SECRET?.trim();

  const missing: string[] = [];
  if (!beyApiKey) missing.push("BEY_API_KEY");
  if (!beyAvatarId) missing.push("BEY_AVATAR_ID");
  if (!livekitUrl) missing.push("LIVEKIT_URL");
  if (!livekitApiKey) missing.push("LIVEKIT_API_KEY");
  if (!livekitApiSecret) missing.push("LIVEKIT_API_SECRET");

  if (missing.length > 0) {
    return NextResponse.json(
      {
        configured: false,
        error: `Beyond Presence avatar service requires server configuration: ${missing.join(", ")}.`,
      },
      { status: 503 }
    );
  }

  let roomName = "";
  let provider = "";
  try {
    const body = await req.json();
    roomName = typeof body?.roomName === "string" ? body.roomName.trim() : "";
    provider = typeof body?.provider === "string" ? body.provider.trim() : "";
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (provider !== "livekit" || !ROOM_NAME_PATTERN.test(roomName)) {
    return NextResponse.json(
      {
        configured: true,
        requiresLiveKitRoom: true,
        error:
          "Beyond Presence video tracks attach to an active LiveKit room session. Start a LiveKit conversation or connect a LiveKit media bridge for Vapi avatar streaming.",
      },
      { status: 400 }
    );
  }

  try {
    const avatarToken = new AccessToken(livekitApiKey, livekitApiSecret, {
      identity: "bey-avatar-agent",
      name: "Carmelia Avatar",
      ttl: "10m",
    });

    avatarToken.addGrant({
      roomJoin: true,
      room: roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    const jwt = await avatarToken.toJwt();

    const response = await fetch("https://api.bey.dev/v1/sessions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": beyApiKey!,
      },
      body: JSON.stringify({
        avatar_id: beyAvatarId,
        url: livekitUrl,
        token: jwt,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          configured: true,
          error: `Beyond Presence session creation returned status ${response.status}.`,
        },
        { status: 502 }
      );
    }

    const data = (await response.json()) as { id?: string };
    return NextResponse.json(
      {
        configured: true,
        sessionId: data.id ?? null,
        participantIdentity: "bey-avatar-agent",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[BeyondPresence] Failed to start session:", err);
    return NextResponse.json(
      { error: "Failed to initialize Beyond Presence avatar session." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const beyApiKey = process.env.BEY_API_KEY?.trim();
  if (!beyApiKey) {
    return NextResponse.json({ stopped: true });
  }

  const sessionId = req.nextUrl.searchParams.get("sessionId")?.trim();
  if (!sessionId || !/^[a-zA-Z0-9_-]{4,64}$/.test(sessionId)) {
    return NextResponse.json({ stopped: true });
  }

  try {
    await fetch(`https://api.bey.dev/v1/sessions/${encodeURIComponent(sessionId)}`, {
      method: "DELETE",
      headers: {
        "x-api-key": beyApiKey,
      },
    });
  } catch {
    // Best-effort cleanup
  }

  return NextResponse.json({ stopped: true });
}
