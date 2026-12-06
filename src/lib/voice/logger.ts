export type LogDomain =
  | "[VoiceProvider]"
  | "[Vapi]"
  | "[LiveKit]"
  | "[BeyondPresence]";

export type LogLevel = "info" | "warn" | "error";

export interface DiagnosticEntry {
  timestamp: string;
  domain: LogDomain;
  level: LogLevel;
  event: string;
  meta?: Record<string, string | number | boolean | null | undefined>;
}

const MAX_DIAGNOSTIC_ENTRIES = 80;
const diagnosticBuffer: DiagnosticEntry[] = [];

const REDACTED_KEYS = new Set([
  "token",
  "jwt",
  "apikey",
  "api_key",
  "apisecret",
  "api_secret",
  "secret",
  "password",
  "transcript",
  "text",
  "phone",
  "email",
  "guest",
  "authorization",
]);

function sanitizeMeta(
  meta?: Record<string, unknown>
): Record<string, string | number | boolean | null | undefined> | undefined {
  if (!meta) return undefined;
  const clean: Record<string, string | number | boolean | null | undefined> = {};
  for (const [k, v] of Object.entries(meta)) {
    const lower = k.toLowerCase();
    if (REDACTED_KEYS.has(lower) || lower.includes("token") || lower.includes("secret") || lower.includes("key")) {
      clean[k] = "[REDACTED]";
      continue;
    }
    if (
      typeof v === "string" ||
      typeof v === "number" ||
      typeof v === "boolean" ||
      v === null ||
      v === undefined
    ) {
      clean[k] = v;
    } else {
      clean[k] = String(v);
    }
  }
  return clean;
}

export function logVoiceEvent(
  domain: LogDomain,
  event: string,
  meta?: Record<string, unknown>,
  level: LogLevel = "info"
): void {
  const safeMeta = sanitizeMeta(meta);
  const entry: DiagnosticEntry = {
    timestamp: new Date().toISOString(),
    domain,
    level,
    event,
    ...(safeMeta ? { meta: safeMeta } : {}),
  };

  diagnosticBuffer.push(entry);
  if (diagnosticBuffer.length > MAX_DIAGNOSTIC_ENTRIES) {
    diagnosticBuffer.shift();
  }

  if (process.env.NODE_ENV !== "production" || level !== "info") {
    const fn =
      level === "error"
        ? console.error
        : level === "warn"
        ? console.warn
        : console.info;
    if (safeMeta) {
      fn(`${domain} ${event}`, safeMeta);
    } else {
      fn(`${domain} ${event}`);
    }
  }
}

export function getRecentVoiceDiagnostics(): readonly DiagnosticEntry[] {
  return diagnosticBuffer;
}
