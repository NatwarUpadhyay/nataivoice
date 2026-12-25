import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Existing pages use `any` in API handler signatures; keep it visible as a
      // warning instead of failing the production build.
      "@typescript-eslint/no-explicit-any": "warn",
      // Marketing copy contains apostrophes in JSX text.
      "react/no-unescaped-entities": "warn",
    },
  },
];

export default eslintConfig;
