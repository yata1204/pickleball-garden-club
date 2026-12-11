create type public.app_role as enum ('admin','customer');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, role public.app_role not null, unique(user_id, role));
alter table public.user_roles enable row level security;
grant select on public.user_roles to authenticated;
create or replace function public.has_role(_user_id uuid, _role public.app_role) returns boolean language sql stable security definer set search_path = public as $$ select exists(select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;
create policy "own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '', birth_month text not null default '', gender text not null default '',
  phone text not null default '', email text not null default '',
  must_set_password boolean not null default true,
  created_at timestamptz not null default now());
alter table public.profiles enable row level security;
grant select, update on public.profiles to authenticated;
create policy "own profile read" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "own profile update" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, birth_month, gender, phone, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), coalesce(new.raw_user_meta_data->>'birth_month',''), coalesce(new.raw_user_meta_data->>'gender',''), coalesce(new.raw_user_meta_data->>'phone',''), coalesce(new.email,''));
  insert into public.user_roles (user_id, role) values (new.id, 'customer');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  title text not null, level text not null, lesson_date date not null, start_time time not null, end_time time not null,
  coach text not null default '', court text not null default '', capacity int not null default 8,
  description text not null default '', is_published boolean not null default true,
  created_at timestamptz not null default now());
alter table public.lessons enable row level security;
grant select on public.lessons to anon, authenticated;
create policy "published lessons" on public.lessons for select to anon using (is_published);
create policy "lessons read auth" on public.lessons for select to authenticated using (is_published or (select public.has_role((select auth.uid()),'admin')));

create table public.reservations (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  user_id uuid,
  name text not null, email text not null, phone text not null,
  rent_paddle boolean not null default false, rent_shoes boolean not null default false,
  amount int not null, payment_method text not null default 'paypay_mock', payment_ref text not null,
  status text not null default 'booked', cancel_fee int, cancelled_at timestamptz, cancel_reason text,
  created_at timestamptz not null default now());
create index on public.reservations(lesson_id);
create index on public.reservations(user_id, created_at desc);
alter table public.reservations enable row level security;
grant select on public.reservations to authenticated;
create policy "own or admin reservations" on public.reservations for select to authenticated using (user_id = (select auth.uid()) or (select public.has_role((select auth.uid()),'admin')));

create table public.vacancy_watchers (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  name text not null, email text not null, created_at timestamptz not null default now(),
  unique(lesson_id, email));
alter table public.vacancy_watchers enable row level security;
grant select on public.vacancy_watchers to authenticated;
create policy "admin watchers" on public.vacancy_watchers for select to authenticated using ((select public.has_role((select auth.uid()),'admin')));

create table public.notification_log (
  id uuid primary key default gen_random_uuid(),
  to_email text not null, kind text not null, subject text not null, body text not null,
  lesson_id uuid, created_at timestamptz not null default now());
alter table public.notification_log enable row level security;
grant select on public.notification_log to authenticated;
create policy "admin notif" on public.notification_log for select to authenticated using ((select public.has_role((select auth.uid()),'admin')));

insert into public.lessons (title, level, lesson_date, start_time, end_time, coach, court, capacity, description) values
('はじめてのピックルボール','初心者', current_date + 2,'10:00','11:30','コーチA','コート1',8,'ラケットの握り方からサーブ、ラリーまで基礎を学びます。'),
('ディンク集中クラス','初級', current_date + 2,'13:00','14:30','コーチB','コート2',2,'キッチンライン際のコントロールショットを重点的に練習します。'),
('ダブルス戦術','中級', current_date + 5,'19:00','20:30','コーチA','コート1',12,'ポジショニングとパートナーとの連携を実戦形式で学びます。'),
('アドバンス・ドリル','上級', current_date + 10,'20:00','21:30','コーチC','コート2',8,'スピードアップとリセットの精度を高めるドリル中心のクラスです。');