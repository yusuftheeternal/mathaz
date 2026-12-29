create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('riyaziyyat', 'fizika', 'kimya', 'azerbaycan-dili', 'ingilis-dili')),
  topic text not null check (length(btrim(topic)) > 0),
  difficulty text not null default 'orta' check (difficulty in ('asan', 'orta', 'cetin')),
  text text not null check (length(btrim(text)) > 0),
  options text[] not null check (array_length(options, 1) = 4),
  correct smallint not null check (correct between 0 and 3),
  explanation text not null check (length(btrim(explanation)) > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index questions_subject_difficulty_idx on public.questions (subject, difficulty);
create index questions_subject_created_idx on public.questions (subject, created_at desc, id);
grant select on public.questions to anon, authenticated;
grant insert, update, delete on public.questions to authenticated;
grant all on public.questions to service_role;
alter table public.questions enable row level security;
create policy "Anyone can read questions" on public.questions
  for select to anon, authenticated using (true);
create policy "Admins add questions" on public.questions
  for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins edit questions" on public.questions
  for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete questions" on public.questions
  for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger questions_touch_updated_at before update on public.questions
  for each row execute function public.touch_updated_at();

create table public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  subject text not null,
  difficulty text,
  size integer not null,
  total integer not null,
  correct integer not null,
  wrong integer not null,
  skipped integer not null,
  percent integer not null,
  duration_seconds integer not null default 0,
  topics jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
create index exam_attempts_user_created_idx on public.exam_attempts (user_id, created_at desc);
grant select, insert on public.exam_attempts to authenticated;
grant all on public.exam_attempts to service_role;
alter table public.exam_attempts enable row level security;
create policy "Users read own attempts" on public.exam_attempts
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Users add own attempts" on public.exam_attempts
  for insert to authenticated with check (user_id = (select auth.uid()));

create or replace function public.draw_questions(_subject text, _count integer, _difficulty text default null)
returns setof public.questions
language sql
volatile
security invoker
set search_path = public
as $$
  select * from public.questions
  where subject = _subject and (_difficulty is null or difficulty = _difficulty)
  order by random()
  limit least(greatest(_count, 0), 50)
$$;
grant execute on function public.draw_questions(text, integer, text) to anon, authenticated, service_role;

create or replace function public.question_stats()
returns table (subject text, topic text, difficulty text, total bigint)
language sql
stable
security invoker
set search_path = public
as $$
  select subject, topic, difficulty, count(*) from public.questions group by subject, topic, difficulty
$$;
grant execute on function public.question_stats() to anon, authenticated, service_role;

insert into public.user_roles (user_id, role)
values ('b18a14dd-0ebf-4c50-ac86-810d65ddf65f', 'admin')
on conflict (user_id, role) do nothing;