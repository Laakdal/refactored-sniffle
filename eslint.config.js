import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

import local from "./tools/eslint-no-comments.js";

export default defineConfig([
  globalIgnores(["node_modules/", ".claude/"]),
  {
    linterOptions: { reportUnusedDisableDirectives: "error" },
    plugins: { local },
    rules: { "local/no-comments": "error" },
  },
  js.configs.recommended,
  {
    languageOptions: { globals: globals.node },
    rules: {
      eqeqeq: ["error", "always"],
      "no-console": ["error", { allow: ["warn", "error"] }],
    },
  },
  prettier,
]);
