import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const eslintConfig = defineConfig([
  ...nextVitals,
  // Regras recomendadas do Vitest, só para os arquivos de teste.
  {
    files: ["testes/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  // Desliga regras de estilo que conflitam com o Prettier (sempre por último).
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
