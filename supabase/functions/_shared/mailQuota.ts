// Durable abuse throttling for public mail-sending edge functions.
// Stores only salted SHA-256 hashes + counters (no raw IP, email or message).
// Backed by public.consume_mail_quota (see supabase/rollout/mail_send_quota.sql).

export interface QuotaRule {
  bucket: string;        // e.g. "enquiry:ip"
  subject: string;       // raw value to hash (IP, email, content); never stored
  limit: number;         // max allowed in window
  windowSeconds: number;
}

/** rpc(bucket, keyHash, limit, windowSeconds) -> true if allowed. Throws on backend error. */
export type ConsumeQuota = (bucket: string, keyHash: string, limit: number, windowSeconds: number) => Promise<boolean>;

export type QuotaOutcome = "allowed" | "limited" | "unavailable";

export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
}

export function normaliseText(s: string): string {
  return s.toLowerCase().replace(/\s+/g, " ").trim();
}

/** Checks rules in order; stops at the first limited rule. Any backend error => "unavailable". */
export async function checkQuotas(rules: QuotaRule[], consume: ConsumeQuota, pepper: string): Promise<QuotaOutcome> {
  try {
    for (const r of rules) {
      const keyHash = await sha256Hex(`${pepper}:${r.bucket}:${r.subject}`);
      const ok = await consume(r.bucket, keyHash, r.limit, r.windowSeconds);
      if (!ok) return "limited";
    }
    return "allowed";
  } catch (e) {
    console.error("mail quota unavailable", e instanceof Error ? e.message : "error");
    return "unavailable";
  }
}

/** Per-isolate fallback used only when the durable store is unavailable (pre-rollout). */
const memory = new Map<string, number[]>();
export function memoryAllow(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const hits = (memory.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) { memory.set(key, hits); return false; }
  hits.push(now);
  memory.set(key, hits);
  if (memory.size > 5000) memory.clear();
  return true;
}

export async function readBoundedJson(req: Request, maxBytes: number): Promise<unknown> {
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) throw new Error("Expected JSON.");
  if (Number(req.headers.get("content-length") || 0) > maxBytes) throw new Error("Request too large.");
  const reader = req.body?.getReader();
  if (!reader) throw new Error("Empty request.");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const r = await reader.read();
    if (r.done) break;
    size += r.value.length;
    if (size > maxBytes) { await reader.cancel(); throw new Error("Request too large."); }
    chunks.push(r.value);
  }
  const bytes = new Uint8Array(size);
  let o = 0;
  for (const c of chunks) { bytes.set(c, o); o += c.length; }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

/** Builds a ConsumeQuota from a supabase-js client with service-role credentials. */
// deno-lint-ignore no-explicit-any
export function rpcConsumer(admin: any): ConsumeQuota {
  return async (bucket, keyHash, limit, windowSeconds) => {
    const { data, error } = await admin.rpc("consume_mail_quota", {
      p_bucket: bucket, p_key_hash: keyHash, p_limit: limit, p_window_seconds: windowSeconds,
    });
    if (error) throw new Error(error.message ?? "rpc error");
    return data === true;
  };
}
