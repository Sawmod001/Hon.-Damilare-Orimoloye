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
  {
    // One-off audit / screenshot helpers are command-line scripts: printing
    // their result is the point.
    files: ["scripts/**/*.{mjs,js}"],
    rules: {
      "no-console": "off",
    },
  },
];

export default config;
