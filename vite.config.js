import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "./vite/sitemap.js";

// Image CDN attivo solo nelle build fatte su Netlify (NETLIFY=true),
// a meno che VITE_IMAGE_CDN non sia impostata a mano
process.env.VITE_IMAGE_CDN ??= String(process.env.NETLIFY === "true");

export default defineConfig({
  plugins: [react(), tailwindcss(), sitemap()],
});
