import { NextResponse, connection } from "next/server";

export async function GET() {
  await connection();
  const vapiConfigured = Boolean(
    process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY?.trim() &&
      process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID?.trim()
  );

  const livekitConfigured = Boolean(
    process.env.LIVEKIT_URL?.trim() &&
      process.env.LIVEKIT_API_KEY?.trim() &&
      process.env.LIVEKIT_API_SECRET?.trim()
  );

  const beyondPresenceConfigured = Boolean(
    process.env.BEY_API_KEY?.trim() && process.env.BEY_AVATAR_ID?.trim()
  );

  const livekitAgentName =
    process.env.LIVEKIT_AGENT_NAME?.trim() || "Carmelia_AI";

  return NextResponse.json(
    {
      vapi: vapiConfigured,
      livekit: livekitConfigured,
      beyondPresence: beyondPresenceConfigured,
      livekitAgentName,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
