# AGENTS.md

Orientações para agentes de IA que trabalham neste repositório.

## Sobre o projeto

Site pessoal com **cartas para a família**, escritas pelo Murilo durante o período em que está longe de casa. O projeto também é um exercício do curso do Filipe Deschamps sobre desenvolvimento com agentes de IA.

O conteúdo é pessoal e afetivo: ao editar textos das cartas, preserve o tom e não altere o conteúdo sem pedido explícito.

## Stack

- **Next.js** (App Router) e **React** — versões em `package.json`
- Estilos com **CSS Modules**
- Imagens com `next/image` (importação estática, `placeholder="blur"`)
- Evite adicionar dependências sem necessidade

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # servir o build
npm run lint    # ESLint (js/recommended + eslint-config-next/core-web-vitals + @vitest/eslint-plugin nos testes, em eslint.config.mjs)
npm run format  # formata com Prettier (configuração padrão, .prettierrc)
npm test        # faz o build e roda os testes do Vitest (em testes/) contra o next start
```

```bash
npm run services:up     # sobe o Postgres local no Docker (infra/compose.yaml)
npm run services:stop   # para o container
npm run services:down   # remove o container (o volume com os dados fica)
```

O banco local é o PostgreSQL 19.0 (`postgres:19.0-alpine`), com as credenciais em `.env.development`. O acesso ao banco passa por `infra/database.js` (`database.query(...)`, uma conexão por consulta).

Os testes (`vitest.config.mjs`) usam `testes/servidor.js` como `globalSetup`: ele carrega `.env.development`, espera o banco aceitar conexões, sobe o `next start` numa porta livre, passa a URL aos testes via `inject("urlDoServidor")` e desliga o servidor no fim. O `npm test` roda `services:up` antes, então o Docker precisa estar rodando.

### Regra: toda rota precisa de um teste E2E

Toda rota (página ou rota de API) precisa de um teste E2E em `testes/`, espelhando o caminho da rota (ex.: `/api/v1/status` → `testes/api/v1/status.test.js`). O teste acessa o servidor de verdade via `fetch` na `urlDoServidor` e, quando a rota usa o banco, o Postgres de verdade: **não use mocks** do servidor, do `fetch` nem do banco. O ESLint bloqueia mocks nos testes (`vitest/no-restricted-vi-methods`) e o Vitest exige pelo menos um `expect` executado (`expect.requireAssertions`). Ao criar ou alterar uma rota, crie ou atualize o teste junto.

O hook de pre-commit (husky, em `.husky/pre-commit`) roda o lint-staged nos arquivos em stage: `eslint --fix` e `prettier --write`, configurados na chave `lint-staged` do `package.json`. Um erro de ESLint bloqueia o commit.

Nos pull requests, o workflow `.github/workflows/linting.yaml` (GitHub Actions) roda `npm run lint -- --max-warnings=0` e `npm run format:check`, e o `.github/workflows/testes.yaml` roda `npm test`.

## Organização

- `app/page.js`: página inicial "em construção" da TabNews (total de conteúdos lido da API pública a cada acesso + confete via `react-confetti` em `app/Confete.js`). As cartas não são listadas nela; acesse-as pela URL.
- `app/api/v1/status/route.js`: `GET /api/v1/status`, retorna `atualizado_em` e, em `dependencias.banco_de_dados`, `versao`, `max_conexoes` e `conexoes_abertas`.
- `infra/`: `compose.yaml` (Postgres local) e `database.js` (cliente do banco).
- `app/(cartas)/`: route group (não aparece na URL) com o layout compartilhado das cartas e uma pasta por carta (`<slug>/page.js` → `/<slug>`, com a foto de fundo em `<slug>/fundo.jpg`).

## Páginas de carta

Cada carta segue o mesmo padrão:

- `export const metadata = { title: "Carta para <Nome>" }`
- Foto de fundo dentro de `<div className={styles.fundo}>` com `<Image fill priority placeholder="blur" sizes="100vw" />`
- Parágrafos `<p>` com o texto, terminando com `<p className={styles.assinatura}>`

### Adicionar uma nova carta

1. Crie a pasta `app/(cartas)/<slug>/` e coloque nela a foto de fundo como `fundo.jpg`.
2. Crie `app/(cartas)/<slug>/page.js` copiando uma carta existente.

## Convenções

- Idioma do código, dos comentários e das mensagens de commit: **português**.
- Commits no estilo `feat: descrição`.

### GitHub Flow

Siga o **GitHub Flow**:

1. Atualize a `main` local (`git checkout main` e `git pull`) e crie a branch de trabalho a partir dessa `main` atualizada.
2. Faça as alterações, abra um pull request para a `main` e faça o merge.
3. Depois do merge, apague a branch local e a remota.
