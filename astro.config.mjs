import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://k22036.github.io",
  base: "/portfolio",
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
});
