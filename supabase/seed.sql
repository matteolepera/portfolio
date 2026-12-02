-- =====================================================================
-- Dati iniziali dei progetti (stato al primo setup, i contenuti live
-- sono stati poi aggiornati dalla dashboard). Usato da `supabase db reset`.
-- =====================================================================

insert into public.projects (
  id, position, sort_order, featured, name, subtitle, badge, description, role, stack,
  link_label, link_url, season, duration, team,
  debrief_goal, debrief_approach, debrief_challenge, debrief_learned
) values
(
  'ferrari-archive', 'P1', 1, true, 'F******', 'Archivio Ferrari', 'In sviluppo · nome top secret',
  'L''archivio tecnico di tutte le Ferrari mai prodotte, dalle stradali alla F1 fino ai prototipi. Niente prezzi, niente vendita: solo storia e dati, organizzati come si deve.',
  'Da solo', array['Laravel', 'React', 'Tailwind', 'MySQL'],
  'Segui la rivelazione su LinkedIn', 'https://www.linkedin.com/in/matteo-le-pera/',
  '[Anno]', '[Durata]', 'Da solo',
  '[Il problema da risolvere]', '[Cosa ho fatto io]', '[La sfida più difficile e come l''ho risolta]', '[Cosa ho imparato]'
),
(
  'focusone', 'P2', 2, false, 'FocusOne', null, null,
  'App a tema Formula 1: team, piloti e power unit della stagione, con backoffice CRUD protetto e API REST.',
  'Full stack', array['Laravel', 'React'],
  null, null,
  '[Anno]', '[Durata]', '[Da solo o N persone]',
  '[Il problema da risolvere]', '[Cosa ho fatto io]', '[La sfida più difficile e come l''ho risolta]', '[Cosa ho imparato]'
),
(
  'aeterna-skin', 'P3', 3, false, 'Aeterna Skin', null, null,
  'E-commerce di skincare in team: mockup su Figma, carrello e checkout in React, invio email con Nodemailer.',
  'In team', array['React', 'Node.js'],
  null, null,
  '[Anno]', '[Durata]', '[N persone]',
  '[Il problema da risolvere]', '[Cosa ho fatto io]', '[La sfida più difficile e come l''ho risolta]', '[Cosa ho imparato]'
),
(
  'trip-and-chill', 'P4', 4, false, 'Trip&Chill', null, null,
  'Rubrica digitale per accompagnatori di viaggio: filtro per mese, form dei viaggi e menu chiamate di emergenza.',
  'Frontend in team', array['React'],
  null, null,
  '[Anno]', '[Durata]', '[N persone]',
  '[Il problema da risolvere]', '[Cosa ho fatto io]', '[La sfida più difficile e come l''ho risolta]', '[Cosa ho imparato]'
);

insert into public.project_laps (project_id, lap_number, text, short) values
('ferrari-archive', 1, 'L''idea parte con Node.js e MySQL.', 'Idea in Node.js e MySQL'),
('ferrari-archive', 2, 'Rifatto da zero: API REST in Laravel e frontend React in due repository.', 'API Laravel e React separati'),
('ferrari-archive', 3, 'Area admin con tre livelli di staff, autenticazione con Sanctum, sito multilingua.', 'Admin, Sanctum e multilingua');

insert into public.project_images (project_id, sort_order, src, label, alt) values
('focusone', 1, '/images/focusone/home-desktop.webp', 'Home', 'Home pubblica di FocusOne'),
('focusone', 2, '/images/focusone/login-backoffice.webp', 'Login', 'Login del backoffice di FocusOne'),
('focusone', 3, '/images/focusone/dashboard-backoffice.webp', 'Dashboard', 'Dashboard del backoffice di FocusOne'),
('aeterna-skin', 1, '/images/aeternaskin/home-desktop.webp', 'Home', 'Home di Aeterna Skin'),
('aeterna-skin', 2, '/images/aeternaskin/popup.webp', 'Popup', 'Popup di Aeterna Skin'),
('aeterna-skin', 3, '/images/aeternaskin/cartpreview.webp', 'Carrello', 'Anteprima del carrello di Aeterna Skin'),
('aeterna-skin', 4, '/images/aeternaskin/checkout.webp', 'Checkout', 'Checkout di Aeterna Skin'),
('aeterna-skin', 5, '/images/aeternaskin/ordine-confermato.webp', 'Ordine', 'Conferma dell''ordine su Aeterna Skin'),
('trip-and-chill', 1, '/images/tripandchill/desktop_screen.webp', 'Desktop', 'Trip&Chill su desktop'),
('trip-and-chill', 2, '/images/tripandchill/tablet_screen.webp', 'Tablet', 'Trip&Chill su tablet'),
('trip-and-chill', 3, '/images/tripandchill/mobile_screen.webp', 'Telefono', 'Trip&Chill su telefono');
