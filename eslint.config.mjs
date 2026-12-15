// ESLint flat config (Next 16 dropped `next lint`; run `npm run lint`).
// Kopp pass, 2026-12-15: added so the site has a lint gate again.
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  {
    // The React Compiler rules that arrived with eslint-config-next 16 flag
    // patterns the older pages use on purpose (state set from an effect after
    // reading the URL or storage). Warnings, not a failed gate.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/purity": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "react/no-unescaped-entities": "warn",
    },
  },
  {
    ignores: [".next/**", "node_modules/**", "public/**", "next-env.d.ts", "db/**"],
  },
];

export default config;
