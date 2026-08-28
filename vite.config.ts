import { defineConfig } from "vite";
import { elurKit } from "@elurjs/kit/vite";

export default defineConfig({
  plugins: [
    elurKit({
      appDir: "src/app",
      islandsDir: "src/islands",
      contentDir: "src/content",
      generatedEntry: ".elur/entry-client.ts",
      clientEntry: "/_elur/entry-client.js",
      lang: "en",
    }),
  ],
});
