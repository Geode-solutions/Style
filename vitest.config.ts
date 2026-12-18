// Node imports
import { fileURLToPath } from "node:url";

// Third party imports
import { defineConfig } from "vitest/config";

// The tests import the package by its name and the generator from @scripts/*: aliases rather than package.json
// "imports", which would publish mappings to scripts/, not in the package
export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^@geode\/style$/u,
        replacement: fileURLToPath(new URL("index.js", import.meta.url)),
      },
      {
        find: /^@geode\/style\/icons$/u,
        replacement: fileURLToPath(new URL("icons.js", import.meta.url)),
      },
      { find: "@scripts", replacement: fileURLToPath(new URL("scripts", import.meta.url)) },
    ],
  },
});
