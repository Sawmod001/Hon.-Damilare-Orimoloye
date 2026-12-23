// ESLint 10 flat config — Next.js + TypeScript
import nextPlugin from "eslint-config-next";

/** @type {import('eslint').Linter.FlatConfig[]} */
const config = [
  // Next.js recommended rules (includes React, React Hooks, @next/next, TypeScript)
  ...nextPlugin,
  {
    rules: {
      // Disallow any unsourced content patterns in components (manual discipline,
      // not machine-enforced; placeholder enforcement is in TodoPlaceholder + build guard)
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },
];

export default config;
