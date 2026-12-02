import { loadEnv } from "vite";

// URL principale del sito: Netlify lo fornisce in build come URL
const FALLBACK_SITE_URL = "https://portfolio-matteo-le-pera.netlify.app";

async function fetchProjectIds({
  VITE_SUPABASE_URL,
  VITE_SUPABASE_PUBLISHABLE_KEY,
}) {
  const response = await fetch(
    `${VITE_SUPABASE_URL.replace(/\/+$/, "")}/rest/v1/projects?select=id,updated_at&order=sort_order`,
    { headers: { apikey: VITE_SUPABASE_PUBLISHABLE_KEY } },
  );
  if (!response.ok) throw new Error(`Supabase ha risposto ${response.status}`);
  return response.json();
}

function entry(loc, lastmod) {
  return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod.slice(0, 10)}</lastmod>` : ""}</url>`;
}

// Genera dist/sitemap.xml con la home e le pagine dei progetti presenti nel database.
// Se Supabase non risponde la build non si blocca: la sitemap contiene solo la home.
export default function sitemap() {
  let env = {};

  return {
    name: "portfolio-sitemap",
    apply: "build",
    configResolved(config) {
      env = loadEnv(config.mode, config.envDir ?? process.cwd(), "VITE_");
    },
    async generateBundle() {
      const siteUrl = (process.env.URL ?? FALLBACK_SITE_URL).replace(/\/$/, "");
      let projects = [];

      try {
        projects = await fetchProjectIds(env);
      } catch (error) {
        this.warn(`Sitemap senza progetti: ${error.message}`);
      }

      const urls = [
        entry(`${siteUrl}/`),
        ...projects.map((project) =>
          entry(
            `${siteUrl}/progetti/${encodeURIComponent(project.id)}`,
            project.updated_at,
          ),
        ),
      ];

      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      });
    },
  };
}
