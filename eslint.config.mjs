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
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off", // any kullanımını warning yap
      "@typescript-eslint/no-unused-vars": "off", // unused variables warning
      "react-hooks/exhaustive-deps": "off", // useEffect dependencies warning
      "@next/next/no-img-element": "off", // img tag warning
      "react/no-unescaped-entities": "off", // unescaped quotes/apostrophes
      "prefer-const": "off", // let vs const
      "@typescript-eslint/no-empty-object-type": "off", // empty interfaces
    },
  },
];

export default eslintConfig;
