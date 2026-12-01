import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { legacyRedirects } from "./src/config";
import { legalPages } from "./src/content/legal";
import { sampleStudies } from "./src/content/samples";

const pages = [
  "case-studies",
  "work",
  ...sampleStudies.map((study) => `case-studies/${study.slug}`),
  ...sampleStudies.map((study) => `work/${study.slug}`),
  ...Object.keys(legalPages).map((page) => `legal/${page}`),
  ...legacyRedirects.map((route) => route.from.slice(1)),
];

function publishablePages(): Plugin {
  let outDir = "";
  return {
    name: "publishable-pages",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const index = resolve(outDir, "index.html");
      for (const page of pages) {
        const directory = resolve(outDir, page);
        mkdirSync(directory, { recursive: true });
        copyFileSync(index, resolve(directory, "index.html"));
      }
      copyFileSync(index, resolve(outDir, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), publishablePages()],
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
});
