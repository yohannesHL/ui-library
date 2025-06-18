import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const examplesDirectory = fileURLToPath(new URL(".", import.meta.url));
const libraryDirectory = resolve(examplesDirectory, "..");

export default defineConfig({
  root: examplesDirectory,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      {
        find: "@yohanneshl/ui-library/styles/globals.css",
        replacement: resolve(libraryDirectory, "src/styles/globals.css"),
      },
      {
        find: "@yohanneshl/ui-library",
        replacement: resolve(libraryDirectory, "src/index.ts"),
      },
      { find: "@", replacement: resolve(libraryDirectory, "src") },
    ],
  },
});
