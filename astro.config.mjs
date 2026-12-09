import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";

export default defineConfig({
  site: "https://indie-lab-ecuador.gabrielavivarona.workers.dev",
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
