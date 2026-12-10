import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // jsx-a11y strict: acessibilidade é requisito do portfólio, não só aviso
  ...compat.extends("next/core-web-vitals", "next/typescript", "plugin:jsx-a11y/strict"),
  {
    // Fontes só de app/fonts (next/font/local): next/font/google quebra o build no Turbopack e depende do Google (ADR 006)
    rules: {
      "no-restricted-imports": ["error", { paths: [{ name: "next/font/google", message: "Use next/font/local com os arquivos de app/fonts (ADR 006)." }] }],
    },
  },
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
