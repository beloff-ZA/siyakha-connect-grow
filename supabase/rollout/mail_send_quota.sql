-- UNAPPLIED. Durable throttle store for send-enquiry / send-quote-request.
-- Holds only salted hashes + counters; rows expire after their window (pruned on use).
create table if not exists public.mail_send_quota (
  bucket text not null check (char_length(bucket) <= 64),
  key_hash text not null check (char_length(key_hash) = 64),
  window_start timestamptz not null,
  hits integer not null default 0,
  expires_at timestamptz not null,
  primary key (bucket, key_hash, window_start)
);
create index if not exists mail_send_quota_expires_idx on public.mail_send_quota (expires_at);

alter table public.mail_send_quota enable row level security;
-- No policies: anon/authenticated cannot read or write.
revoke all on public.mail_send_quota from anon, authenticated;
grant select, insert, update, delete on public.mail_send_quota to service_role;

create or replace function public.consume_mail_quota(
  p_bucket text, p_key_hash text, p_limit integer, p_window_seconds integer
) returns boolean
language plpgsql security definer set search_path = public as $$
declare
  v_start timestamptz;
  v_hits integer;
begin
  if p_limit < 1 or p_window_seconds < 1 or p_window_seconds > 604800 then
    raise exception 'invalid quota';
  end if;
  v_start := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  delete from public.mail_send_quota where expires_at < now()
    and ctid in (select ctid from public.mail_send_quota where expires_at < now() limit 100);
  insert into public.mail_send_quota as q (bucket, key_hash, window_start, hits, expires_at)
  values (p_bucket, p_key_hash, v_start, 1, v_start + make_interval(secs => p_window_seconds))
  on conflict (bucket, key_hash, window_start) do update set hits = q.hits + 1
  returning hits into v_hits;
  return v_hits <= p_limit;
end $$;

revoke all on function public.consume_mail_quota(text, text, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_mail_quota(text, text, integer, integer) to service_role;
