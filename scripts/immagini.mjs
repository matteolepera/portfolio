// Gestione delle schermate dei progetti su Supabase Storage, da terminale.
//
//   npm run immagini -- aggiungi <progetto> <file> --label "Home" --alt "Home di X" [--device desktop|tablet|mobile] [--cover]
//   npm run immagini -- migra
//
// Richiede in .env.local VITE_SUPABASE_URL e SUPABASE_SECRET_KEY (chiave segreta
// del progetto: non deve mai avere il prefisso VITE_ né finire nel repository).

import { readFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { parseArgs } from "node:util";
import { createClient } from "@supabase/supabase-js";
import { imageSize } from "image-size";

const BUCKET = "project-images";
const DEVICES = ["desktop", "tablet", "mobile"];
const MIME = {
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

function fail(message) {
  console.error(`✖ ${message}`);
  process.exit(1);
}

// Errori del database con un suggerimento per i casi noti
function describe(error) {
  if (error.code === "42501")
    return `${error.message}\n  La chiave segreta non ha i permessi sulle tabelle: applica la migrazione 20261202000100_permessi_service_role.sql`;
  return error.message;
}

function client() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key)
    fail("Servono VITE_SUPABASE_URL e SUPABASE_SECRET_KEY in .env.local");
  return createClient(url, key, { auth: { persistSession: false } });
}

async function readImage(file) {
  const type = MIME[extname(file).toLowerCase()];
  if (!type)
    fail(`Formato non supportato: ${file} (usa webp, avif, png o jpg)`);

  const bytes = await readFile(file).catch(() =>
    fail(`File non trovato: ${file}`),
  );
  const { width, height } = imageSize(bytes);
  return { bytes, type, width, height };
}

async function upload(supabase, path, image, upsert) {
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, image.bytes, { contentType: image.type, upsert });
  if (error) fail(`Caricamento di ${path} non riuscito: ${error.message}`);
}

// Carica una nuova schermata e la mette in fondo alla galleria del progetto
async function add(supabase, [projectId, file], options) {
  if (!projectId || !file)
    fail("Uso: aggiungi <progetto> <file> --label ... --alt ...");
  if (!options.label || !options.alt) fail("--label e --alt sono obbligatori");
  const device = options.device ?? "desktop";
  if (!DEVICES.includes(device))
    fail(`--device deve essere ${DEVICES.join(", ")}`);

  const image = await readImage(file);

  const { data: project, error: projectError } = await supabase
    .from("projects")
    .select("id")
    .eq("id", projectId)
    .maybeSingle();
  if (projectError) fail(describe(projectError));
  if (!project) fail(`Progetto "${projectId}" non trovato`);

  const path = `${projectId}/${basename(file)}`;
  await upload(supabase, path, image, false);

  const { data: last } = await supabase
    .from("project_images")
    .select("sort_order")
    .eq("project_id", projectId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (options.cover) {
    await supabase
      .from("project_images")
      .update({ is_cover: false })
      .eq("project_id", projectId);
  }

  const { error } = await supabase.from("project_images").insert({
    project_id: projectId,
    sort_order: (last?.sort_order ?? 0) + 1,
    src: path,
    label: options.label,
    alt: options.alt,
    device,
    width: image.width,
    height: image.height,
    is_cover: Boolean(options.cover),
  });
  if (error) {
    await supabase.storage.from(BUCKET).remove([path]);
    fail(`Inserimento nel database non riuscito: ${describe(error)}`);
  }

  console.log(
    `✔ ${path} (${image.width}×${image.height}) aggiunta a ${projectId}`,
  );
}

// Sposta nel bucket le schermate ancora servite da public/images
async function migrate(supabase) {
  const { data: rows, error } = await supabase
    .from("project_images")
    .select("id, src")
    .like("src", "/images/%");
  if (error) fail(describe(error));
  if (rows.length === 0) return console.log("Niente da migrare.");

  for (const row of rows) {
    const path = row.src.replace(/^\/images\//, "");
    const image = await readImage(join("public", row.src));
    await upload(supabase, path, image, true);

    const { error: updateError } = await supabase
      .from("project_images")
      .update({ src: path, width: image.width, height: image.height })
      .eq("id", row.id);
    if (updateError) fail(describe(updateError));

    console.log(`✔ ${row.src} → ${BUCKET}/${path}`);
  }

  console.log(
    `\n${rows.length} schermate migrate. Ora si possono eliminare le cartelle dei progetti in public/images.`,
  );
}

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: {
    label: { type: "string" },
    alt: { type: "string" },
    device: { type: "string" },
    cover: { type: "boolean" },
  },
});

const [command, ...args] = positionals;
const supabase = client();

if (command === "aggiungi") await add(supabase, args, values);
else if (command === "migra") await migrate(supabase);
else fail("Comandi disponibili: aggiungi, migra");
