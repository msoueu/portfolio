import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // jsx-a11y strict: acessibilidade é requisito do portfólio (GUARDRAILS), não só aviso
  ...compat.extends("next/core-web-vitals", "next/typescript", "plugin:jsx-a11y/strict"),
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      ".open-next/**",
      ".wrangler/**",
      "cloudflare-env.d.ts",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
