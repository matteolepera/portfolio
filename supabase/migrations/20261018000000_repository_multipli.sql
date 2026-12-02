-- =====================================================================
-- Più repository per progetto, ognuno con la sua etichetta
-- =====================================================================

alter table public.projects add column repos jsonb not null default '[]';

-- Il vecchio campo con un solo repository non serve più
alter table public.projects drop column repo_url;
