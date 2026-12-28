-- Jalankan SQL ini di SQL Editor pada project Supabase baru kamu
-- Tabel menggunakan prefix uxlearn_ agar rapi dan terisolasi

create table if not exists public.uxlearn_users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password text not null,
  full_name text not null,
  role text not null check (role in ('siswa', 'guru')),
  created_at timestamptz default now()
);

create table if not exists public.uxlearn_question_bank (
  id uuid primary key default gen_random_uuid(),
  mapel text not null,
  tema text not null,
  tingkat text not null default 'SEDANG',
  pertanyaan text not null,
  opsi_a text not null,
  opsi_b text not null,
  opsi_c text not null,
  opsi_d text not null,
  kunci text not null check (kunci in ('A', 'B', 'C', 'D')),
  pembahasan text default '',
  created_at timestamptz default now()
);

create table if not exists public.uxlearn_cbt_exams (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  mapel text not null,
  jadwal_mulai text,
  jadwal_selesai text,
  durasi integer not null default 60,
  kkm integer not null default 75,
  jumlah_soal integer not null default 5,
  token text not null,
  seb_key text default '',
  acak_soal boolean default true,
  acak_opsi boolean default true,
  tampil_hasil boolean default true,
  wajib_seb boolean default false,
  petunjuk text default '',
  soal_ids jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists public.uxlearn_evaluations (
  id uuid primary key default gen_random_uuid(),
  username text not null,
  score integer not null,
  total integer not null,
  created_at timestamptz default now()
);

create table if not exists public.uxlearn_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);

-- Berikan hak akses eksplisit ke role anon & authenticated untuk Data API
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.uxlearn_users to anon, authenticated;
grant select, insert, update, delete on public.uxlearn_question_bank to anon, authenticated;
grant select, insert, update, delete on public.uxlearn_cbt_exams to anon, authenticated;
grant select, insert on public.uxlearn_evaluations to anon, authenticated;
grant insert on public.uxlearn_contact_messages to anon, authenticated;

-- Aktifkan RLS + policy akses untuk client
alter table public.uxlearn_users enable row level security;
alter table public.uxlearn_question_bank enable row level security;
alter table public.uxlearn_cbt_exams enable row level security;
alter table public.uxlearn_evaluations enable row level security;
alter table public.uxlearn_contact_messages enable row level security;

drop policy if exists "Allow anon read users" on public.uxlearn_users;
drop policy if exists "Allow anon insert users" on public.uxlearn_users;
drop policy if exists "Allow anon all question_bank" on public.uxlearn_question_bank;
drop policy if exists "Allow anon all cbt_exams" on public.uxlearn_cbt_exams;
drop policy if exists "Allow anon all evaluations" on public.uxlearn_evaluations;
drop policy if exists "Allow anon insert contact" on public.uxlearn_contact_messages;

drop policy if exists "Allow anon update users" on public.uxlearn_users;
create policy "Allow anon read users" on public.uxlearn_users for select to anon using (true);
create policy "Allow anon insert users" on public.uxlearn_users for insert to anon with check (true);
create policy "Allow anon update users" on public.uxlearn_users for update to anon using (true) with check (true);

create policy "Allow anon all question_bank" on public.uxlearn_question_bank for all to anon using (true) with check (true);
create policy "Allow anon all cbt_exams" on public.uxlearn_cbt_exams for all to anon using (true) with check (true);
create policy "Allow anon all evaluations" on public.uxlearn_evaluations for all to anon using (true) with check (true);
create policy "Allow anon insert contact" on public.uxlearn_contact_messages for insert to anon with check (true);

-- Akun Demo (Siswa & Guru)
insert into public.uxlearn_users (username, password, full_name, role)
values
  ('pelajar', 'rangga123', 'Pelajar Demo', 'siswa'),
  ('pengajar', 'dosen123', 'Putu Rangga (Guru)', 'guru')
on conflict (username) do nothing;
