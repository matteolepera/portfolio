-- =====================================================================
-- Schema iniziale: progetti, giri, immagini · sola lettura per il sito
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Tabelle
-- ---------------------------------------------------------------------

-- Progetti: una riga per progetto, con scheda tecnica e debriefing
create table public.projects (
  id                 text primary key,             -- parte finale dell'indirizzo: /progetti/focusone
  position           text not null,                -- P1, P2, P3...
  sort_order         smallint not null unique,     -- ordine di visualizzazione
  featured           boolean not null default false,
  name               text not null,
  subtitle           text,
  badge              text,
  description        text not null,
  role               text not null,
  stack              text[] not null default '{}',
  image              text,
  repo_url           text,
  link_label         text,
  link_url           text,
  season             text,
  duration           text,
  team               text,
  debrief_goal       text,
  debrief_approach   text,
  debrief_challenge  text,
  debrief_learned    text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

-- Giri: l'evoluzione di un progetto, in ordine
create table public.project_laps (
  id          bigint generated always as identity primary key,
  project_id  text not null references public.projects (id) on delete cascade,
  lap_number  smallint not null,
  text        text not null,                       -- testo completo, per la pagina del progetto
  short       text not null,                       -- testo breve, per la card in home
  unique (project_id, lap_number)
);

-- Immagini: le schermate della galleria, in ordine
create table public.project_images (
  id          bigint generated always as identity primary key,
  project_id  text not null references public.projects (id) on delete cascade,
  sort_order  smallint not null,
  src         text not null,
  label       text not null,                       -- nome breve: Cam 1 · Home
  alt         text not null,                       -- descrizione per gli screen reader
  unique (project_id, sort_order)
);

create index project_laps_project_id_idx on public.project_laps (project_id);
create index project_images_project_id_idx on public.project_images (project_id);


-- ---------------------------------------------------------------------
-- 2. Data di ultima modifica aggiornata in automatico
-- ---------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_updated_at();


-- ---------------------------------------------------------------------
-- 3. Sicurezza: il sito può solo leggere
-- ---------------------------------------------------------------------

-- Row Level Security attiva su tutte e tre le tabelle
alter table public.projects enable row level security;
alter table public.project_laps enable row level security;
alter table public.project_images enable row level security;

-- Regole: chiunque può leggere, nessuno può scrivere dal sito
create policy "Progetti leggibili da tutti"
on public.projects for select
to anon, authenticated
using (true);

create policy "Giri leggibili da tutti"
on public.project_laps for select
to anon, authenticated
using (true);

create policy "Immagini leggibili da tutti"
on public.project_images for select
to anon, authenticated
using (true);

-- Permessi per la Data API: solo lettura
grant select on public.projects, public.project_laps, public.project_images to anon, authenticated;
