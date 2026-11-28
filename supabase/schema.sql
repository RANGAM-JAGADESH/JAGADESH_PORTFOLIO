-- ─────────────────────────────────────────────────────────────
-- Recruiter messages for the portfolio contact form.
-- Run this once in Supabase: SQL Editor → New query → paste → Run.
--
-- Visitors (the "anon" role) can ONLY add messages. They cannot read,
-- edit or delete anything, so nobody can see other people's emails.
-- You read the messages in Supabase: Table Editor → recruiter_messages.
-- ─────────────────────────────────────────────────────────────

create table if not exists public.recruiter_messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null,                       -- groups follow-up messages from the same visitor
  created_at      timestamptz not null default now(),
  name            text not null check (char_length(btrim(name)) between 1 and 120),
  email           text not null check (char_length(email) <= 254 and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  company         text check (company is null or char_length(company) <= 120),
  message         text not null check (char_length(btrim(message)) between 1 and 2000),
  is_read         boolean not null default false,      -- for you: tick when you have read it
  replied         boolean not null default false       -- for you: tick when you have answered
);

create index if not exists recruiter_messages_created_idx on public.recruiter_messages (created_at desc);
create index if not exists recruiter_messages_conversation_idx on public.recruiter_messages (conversation_id, created_at);

alter table public.recruiter_messages enable row level security;

-- start from nothing, then give visitors the one thing they need
revoke all on table public.recruiter_messages from anon, authenticated;
grant insert (conversation_id, name, email, company, message) on table public.recruiter_messages to anon;

drop policy if exists "visitors can leave a message" on public.recruiter_messages;
create policy "visitors can leave a message"
  on public.recruiter_messages
  for insert
  to anon
  with check (true);   -- the column checks above do the validation

-- Tiny function a scheduled job calls so a free Supabase project is not paused for inactivity.
create or replace function public.keepalive()
returns text
language sql
security definer
set search_path = ''
as $$ select 'ok'::text $$;

revoke all on function public.keepalive() from public;
grant execute on function public.keepalive() to anon;
