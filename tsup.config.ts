import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: {
      index: "src/index.ts",
    },
    format: ["esm", "cjs"],
    outExtension({ format }) {
      return {
        js: format === "esm" ? ".mjs" : ".js",
      };
    },
    dts: true,
    sourcemap: true,
    clean: true,
    external: ["react", "react-dom"],
    treeshake: true,
  },
  {
    entry: {
      "cli/init": "src/cli/init.ts",
    },
    format: ["cjs"],
    dts: false,
    sourcemap: false,
    clean: false,
    platform: "node",
    banner: {
      js: "#!/usr/bin/env node",
    },
  },
]);
