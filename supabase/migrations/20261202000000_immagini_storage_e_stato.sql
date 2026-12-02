-- =====================================================================
-- Immagini su Supabase Storage, dimensioni e copertina · stato progetto
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1. Bucket pubblico per le schermate dei progetti
-- ---------------------------------------------------------------------

-- Lettura pubblica tramite URL; il caricamento avviene solo con la chiave
-- segreta (dashboard o `npm run immagini`), quindi non servono policy di scrittura.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-images',
  'project-images',
  true,
  5242880, -- 5 MB
  array['image/webp', 'image/avif', 'image/png', 'image/jpeg']
)
on conflict (id) do nothing;


-- ---------------------------------------------------------------------
-- 2. Dimensioni e copertina delle immagini
-- ---------------------------------------------------------------------

-- src può essere un percorso nel bucket (focusone/home.webp),
-- un URL completo o un file in public/ del sito (/images/...).
alter table public.project_images
  add column width    smallint check (width > 0),
  add column height   smallint check (height > 0),
  add column is_cover boolean not null default false;

comment on column public.project_images.src is
  'Percorso nel bucket project-images, URL completo o percorso in public/ (/images/...)';

-- Al massimo una copertina per progetto
create unique index project_images_one_cover_idx
on public.project_images (project_id)
where is_cover;

-- Dimensioni delle schermate già presenti
update public.project_images as i
set width = d.width, height = d.height
from (values
  ('/images/focusone/home-desktop.webp',          1600,  774),
  ('/images/focusone/login-backoffice.webp',      1600,  774),
  ('/images/focusone/dashboard-backoffice.webp',  1600,  774),
  ('/images/aeternaskin/home-desktop.webp',       1600,  774),
  ('/images/aeternaskin/popup.webp',              1600,  774),
  ('/images/aeternaskin/cartpreview.webp',        1600,  774),
  ('/images/aeternaskin/checkout.webp',           1600, 1708),
  ('/images/aeternaskin/ordine-confermato.webp',  1600, 1034),
  ('/images/tripandchill/desktop_screen.webp',    1600,  763),
  ('/images/tripandchill/tablet_screen.webp',     1152, 1650),
  ('/images/tripandchill/mobile_screen.webp',      720, 1562)
) as d (src, width, height)
where i.src = d.src;

-- La copertina sostituisce la colonna projects.image (vuota per tutti i progetti)
alter table public.projects drop column image;


-- ---------------------------------------------------------------------
-- 3. Stato del progetto, indipendente dalla posizione in classifica
-- ---------------------------------------------------------------------

alter table public.projects
add column status text not null default 'completed'
check (status in ('in_progress', 'completed'));

update public.projects set status = 'in_progress' where position = 'P1';
