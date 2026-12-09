// Plantilla oficial Astro + Tailwind + Motion; integración React para conservar el diseño original.
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
export default defineConfig({
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
