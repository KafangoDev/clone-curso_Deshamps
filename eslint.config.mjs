import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const mensagemSemMock =
  "Mocks não são permitidos: os testes devem usar o servidor, o fetch e o banco de verdade.";

const eslintConfig = defineConfig([
  // Regras recomendadas do JavaScript (documentação oficial do ESLint 9).
  {
    files: ["**/*.{js,jsx,mjs}"],
    plugins: {
      js,
    },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  // Regras recomendadas do Vitest, só para os arquivos de teste.
  {
    files: ["testes/**/*.test.js"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      // Bloqueia mocks, spies e stubs, conforme a regra de testes E2E.
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          fn: mensagemSemMock,
          mock: mensagemSemMock,
          doMock: mensagemSemMock,
          unmock: mensagemSemMock,
          doUnmock: mensagemSemMock,
          spyOn: mensagemSemMock,
          mocked: mensagemSemMock,
          stubGlobal: mensagemSemMock,
          unstubAllGlobals: mensagemSemMock,
          stubEnv: mensagemSemMock,
          unstubAllEnvs: mensagemSemMock,
          importMock: mensagemSemMock,
        },
      ],
    },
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
