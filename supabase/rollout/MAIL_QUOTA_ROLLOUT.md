# Mail quota rollout (unapplied)

Affects: `send-enquiry`, `send-quote-request`. Nothing below has been applied or deployed.

1. Apply `supabase/rollout/mail_send_quota.sql` as a reviewed migration (creates `mail_send_quota`, RLS on, no policies, `consume_mail_quota` executable by service_role only).
2. Optional: add secret `MAIL_QUOTA_PEPPER` (random 32+ chars). Without it a fixed pepper is used; changing it later only resets counters.
3. Deploy both functions. Before step 1 the functions still work, using a per-instance in-memory limit (not durable) and skipping the quote customer confirmation email (fail closed).

Limits (per salted SHA-256 hash, no raw IP/email/message stored):
- global 60/h per function; per IP 5/h; per submitter email 3/day; identical content 1/day.
- Quote customer confirmation: 1 per address per day.
Over limit returns 429 with a WhatsApp suggestion. Rows expire after their window and are pruned on use.

Smoke test after rollout (synthetic address you own): submit once -> 200; repeat identical -> 429.
