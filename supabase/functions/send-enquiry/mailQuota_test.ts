import { assertEquals, assertRejects } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { checkQuotas, memoryAllow, readBoundedJson, type ConsumeQuota } from "../_shared/mailQuota.ts";

function mockStore() {
  const hits = new Map<string, number>();
  const seen: string[] = [];
  const consume: ConsumeQuota = async (bucket, key, limit) => {
    seen.push(key);
    const n = (hits.get(bucket + key) ?? 0) + 1;
    hits.set(bucket + key, n);
    return n <= limit;
  };
  return { consume, seen };
}
const rule = (subject: string, limit = 2) => [{ bucket: "t:ip", subject, limit, windowSeconds: 60 }];

Deno.test("blocks after limit per subject, others unaffected", async () => {
  const { consume } = mockStore();
  assertEquals(await checkQuotas(rule("1.1.1.1"), consume, "p"), "allowed");
  assertEquals(await checkQuotas(rule("1.1.1.1"), consume, "p"), "allowed");
  assertEquals(await checkQuotas(rule("1.1.1.1"), consume, "p"), "limited");
  assertEquals(await checkQuotas(rule("2.2.2.2"), consume, "p"), "allowed");
});

Deno.test("duplicate content is limited to one send", async () => {
  const { consume } = mockStore();
  const dup = [{ bucket: "t:dup", subject: "a@b.co|hello", limit: 1, windowSeconds: 86400 }];
  assertEquals(await checkQuotas(dup, consume, "p"), "allowed");
  assertEquals(await checkQuotas(dup, consume, "p"), "limited");
});

Deno.test("store never receives raw IP or email", async () => {
  const { consume, seen } = mockStore();
  await checkQuotas([{ bucket: "t:email", subject: "visitor@example.com", limit: 5, windowSeconds: 60 }, ...rule("9.9.9.9")], consume, "p");
  for (const k of seen) {
    assertEquals(/^[0-9a-f]{64}$/.test(k), true);
    assertEquals(k.includes("9.9.9.9") || k.includes("visitor"), false);
  }
});

Deno.test("backend error reports unavailable", async () => {
  const failing: ConsumeQuota = () => Promise.reject(new Error("relation does not exist"));
  assertEquals(await checkQuotas(rule("x"), failing, "p"), "unavailable");
});

Deno.test("memory fallback limits within window and resets after", () => {
  assertEquals(memoryAllow("k", 1, 1000, 0), true);
  assertEquals(memoryAllow("k", 1, 1000, 500), false);
  assertEquals(memoryAllow("k", 1, 1000, 1500), true);
});

Deno.test("bounded JSON rejects oversize and non-JSON", async () => {
  const big = new Request("http://x", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ a: "x".repeat(2000) }) });
  await assertRejects(() => readBoundedJson(big, 100));
  const txt = new Request("http://x", { method: "POST", headers: { "content-type": "text/plain" }, body: "{}" });
  await assertRejects(() => readBoundedJson(txt, 100));
  const ok = new Request("http://x", { method: "POST", headers: { "content-type": "application/json" }, body: '{"a":1}' });
  assertEquals(await readBoundedJson(ok, 100), { a: 1 });
});
