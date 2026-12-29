-- Kiné PGA — Suivi pédagogique privé
-- À exécuter dans le SQL Editor d'un projet Supabase personnel.
-- Ne jamais publier de clé secret/service_role dans GitHub.
create table if not exists public.pga_coaches (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create table if not exists public.pga_student_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  student_label text not null default 'Étudiant',
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint pga_payload_object check (jsonb_typeof(payload) = 'object'),
  constraint pga_payload_max_length check (octet_length(payload::text) < 500000),
  constraint pga_label_length check (char_length(student_label) between 1 and 80)
);
create or replace function public.pga_set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
drop trigger if exists pga_student_progress_updated_at on public.pga_student_progress;
create trigger pga_student_progress_updated_at
before update on public.pga_student_progress
for each row execute function public.pga_set_updated_at();

alter table public.pga_coaches enable row level security;
alter table public.pga_student_progress enable row level security;

revoke all on public.pga_coaches from anon, authenticated;
revoke all on public.pga_student_progress from anon, authenticated;
grant select on public.pga_coaches to authenticated;
grant select,insert,update on public.pga_student_progress to authenticated;

drop policy if exists pga_coach_self on public.pga_coaches;
create policy pga_coach_self on public.pga_coaches
for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists pga_student_reads_own on public.pga_student_progress;
create policy pga_student_reads_own on public.pga_student_progress
for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists pga_coach_reads_students on public.pga_student_progress;
create policy pga_coach_reads_students on public.pga_student_progress
for select to authenticated using (
  exists (select 1 from public.pga_coaches c where c.user_id = (select auth.uid()))
);

drop policy if exists pga_student_inserts_own on public.pga_student_progress;
create policy pga_student_inserts_own on public.pga_student_progress
for insert to authenticated with check (
  user_id = (select auth.uid()) and
  not exists(select 1 from public.pga_coaches c where c.user_id = (select auth.uid()))
);

drop policy if exists pga_student_updates_own on public.pga_student_progress;
create policy pga_student_updates_own on public.pga_student_progress
for update to authenticated using (
  user_id = (select auth.uid()) and
  not exists(select 1 from public.pga_coaches c where c.user_id = (select auth.uid()))
) with check (
  user_id = (select auth.uid()) and
  not exists(select 1 from public.pga_coaches c where c.user_id = (select auth.uid()))
);

-- IMPORTANT : après avoir créé ton compte de coach dans Authentication → Users,
-- remplace l’adresse ci-dessous et exécute CETTE commande séparément
-- dans SQL Editor (ne pas enregistrer ton adresse privée dans le dépôt GitHub) :
--
-- INSERT INTO public.pga_coaches (user_id)
-- SELECT id FROM auth.users WHERE email = 'TON_ADRESSE_EMAIL'
-- ON CONFLICT (user_id) DO NOTHING;
--
-- Crée ensuite le compte étudiant dans Authentication → Users.
-- Désactive les inscriptions publiques si tu ne souhaites autoriser que ces comptes.
-- Vérifie en pratique avec deux comptes : étudiant ne lit que son entrée,
-- coach lit la progression ; une requête sans compte n'accède à rien.
