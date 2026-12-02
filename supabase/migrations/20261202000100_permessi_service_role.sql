-- =====================================================================
-- Permessi della chiave segreta (ruolo service_role) sulle tabelle
-- =====================================================================

-- service_role ignora la RLS ma ha comunque bisogno dei GRANT sulle tabelle.
-- Lo schema iniziale li dava solo ad anon e authenticated (sola lettura),
-- quindi lo script `npm run immagini` riceveva "permission denied".
-- Il sito continua a usare la chiave publishable: per lui non cambia nulla.
grant select, insert, update, delete
on public.projects, public.project_laps, public.project_images
to service_role;
