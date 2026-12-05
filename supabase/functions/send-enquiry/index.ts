// Public edge function — website enquiry form (no auth required)
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.23.8";
import { createClient } from "npm:@supabase/supabase-js@2";
import { checkQuotas, clientIp, memoryAllow, normaliseText, readBoundedJson, rpcConsumer, type QuotaRule } from "../_shared/mailQuota.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";

const RECIPIENTS = ["nikita@siyakhatechnology.co.za"];
const FROM = "Siyakha Website <notifications@mail.siyakhatechnology.co.za>";
const FALLBACK_FROM = "Siyakha Website <onboarding@resend.dev>";
// Last-resort delivery while the branded sending domain is pending verification
const FALLBACK_RECIPIENTS = ["nikitajacobs01@gmail.com"];

function esc(s: unknown) {
  return (s ?? "").toString()
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
const QUOTA_PEPPER = Deno.env.get("MAIL_QUOTA_PEPPER") ?? "siyakha-mail-quota";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const MAX_BODY_BYTES = 16 * 1024;

export function enquiryRules(ip: string, email: string, message: string): QuotaRule[] {
  return [
    { bucket: "enquiry:global", subject: "all", limit: 60, windowSeconds: 3600 },
    { bucket: "enquiry:ip", subject: ip, limit: 5, windowSeconds: 3600 },
    { bucket: "enquiry:email", subject: email.toLowerCase(), limit: 3, windowSeconds: 86400 },
    { bucket: "enquiry:dup", subject: `${email.toLowerCase()}|${normaliseText(message)}`, limit: 1, windowSeconds: 86400 },
  ];
}

const isEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

const EnquirySchema = z.object({
  name: z.string().trim().min(1).max(120),
  company: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(60).default(""),
  region: z.enum(["South Africa", "GCC", "UK", "Other"]),
  clientType: z.enum(["Estates", "Commercial", "Schools", "Government", "Event Wi-Fi", "Other"]),
  timeline: z.enum(["0–3 months", "3–6 months", "6–12 months", "12+ months / planning"]),
  role: z.enum(["Brand representative", "Agency", "Venue owner or manager", "Event organiser", "Public sector", "Other"]),
  message: z.string().trim().min(1).max(4000),
  verificationFirst: z.number().int().min(2).max(8),
  verificationSecond: z.number().int().min(2).max(8),
  verificationAnswer: z.number().int().min(0).max(20),
});

serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (b: unknown, status = 200) =>
    new Response(JSON.stringify(b), { status, headers: { "Content-Type": "application/json", ...corsHeaders } });

  if (!RESEND_API_KEY) return json({ error: "Email service not configured" }, 500);

  try {
    if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
    let body: unknown;
    try { body = await readBoundedJson(req, MAX_BODY_BYTES); }
    catch { return json({ error: "Invalid request." }, 400); }
    const parsed = EnquirySchema.safeParse(body);
    if (!parsed.success) return json({ error: "Please complete all required fields and the verification check." }, 400);
    const {
      name, email, company, phone, region, clientType, timeline, role, message,
      verificationFirst, verificationSecond, verificationAnswer,
    } = parsed.data;

    if (verificationAnswer !== verificationFirst + verificationSecond) {
      return json({ error: "Verification check failed. Please try again." }, 400);
    }

    if (!isEmail(email)) return json({ error: "A valid email is required." }, 400);

    const ip = clientIp(req);
    const outcome = SUPABASE_URL && SERVICE_KEY
      ? await checkQuotas(enquiryRules(ip, email, message), rpcConsumer(createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false } })), QUOTA_PEPPER)
      : "unavailable";
    if (outcome === "limited") return json({ error: "Too many enquiries. Please try again later or contact us on WhatsApp." }, 429);
    if (outcome === "unavailable" && (!memoryAllow("enquiry:global", 20, 3600_000) || !memoryAllow(`enquiry:ip:${ip}`, 3, 3600_000))) {
      return json({ error: "Too many enquiries. Please try again later or contact us on WhatsApp." }, 429);
    }

    const subject = `Project enquiry — ${clientType || "General"} · ${region || "—"} · ${company || name}`;
    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;color:#111">
        <h2 style="margin:0 0 12px">New project enquiry</h2>
        <p><strong>Client type:</strong> ${esc(clientType)}<br/>
        <strong>Region:</strong> ${esc(region)}<br/>
        <strong>Timeline:</strong> ${esc(timeline)}<br/>
        <strong>Role:</strong> ${esc(role)}</p>
        <hr/>
        <p><strong>Name:</strong> ${esc(name)}<br/>
        <strong>Company:</strong> ${esc(company)}<br/>
        <strong>Email:</strong> ${esc(email)}<br/>
        <strong>Phone:</strong> ${esc(phone) || "—"}</p>
        <hr/>
        <p><strong>Message:</strong></p>
        <p>${esc(message).replace(/\n/g, "<br/>")}</p>
      </div>`;

    const send = (from: string, to: string[]) =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, reply_to: email, subject, html }),
      });

    let res = await send(FROM, RECIPIENTS);
    let data = await res.json();
    if (!res.ok) {
      console.error("Resend error (primary from)", data);
      // Fallback to a verified sending domain if the branded domain is not verified
      res = await send(FALLBACK_FROM, FALLBACK_RECIPIENTS);
      data = await res.json();
      if (!res.ok) {
        console.error("Resend error (fallback from)", data);
        return json({ error: "Failed to send enquiry" }, 502);
      }
    }
    return json({ id: data.id, status: "sent" });
  } catch (e) {
    console.error("send-enquiry error", e);
    return json({ error: "Unexpected error" }, 500);
  }
});
