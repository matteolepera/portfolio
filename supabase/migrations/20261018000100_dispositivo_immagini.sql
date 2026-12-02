-- =====================================================================
-- Tipo di dispositivo di ogni schermata, per la cornice del carosello
-- =====================================================================

alter table public.project_images
add column device text not null default 'desktop'
check (device in ('desktop', 'tablet', 'mobile'));
