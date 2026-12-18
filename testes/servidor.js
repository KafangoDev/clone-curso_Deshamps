import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { createRequire } from "node:module";
import database from "../infra/database.js";

const require = createRequire(import.meta.url);
const NEXT_BIN = require.resolve("next/dist/bin/next");

const TEMPO_LIMITE_MS = 60_000;

async function portaLivre() {
  const servidor = createServer().listen(0);
  await once(servidor, "listening");
  const { port } = servidor.address();
  servidor.close();
  await once(servidor, "close");
  return port;
}

// Qualquer resposta HTTP indica que o servidor já está aceitando conexões.
async function esperarServidor(url, processo) {
  const limite = Date.now() + TEMPO_LIMITE_MS;
  while (Date.now() < limite) {
    if (processo.exitCode !== null) {
      throw new Error(`next start encerrou com código ${processo.exitCode}`);
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 200));
    }
  }
  throw new Error(`next start não respondeu em ${TEMPO_LIMITE_MS} ms`);
}

// O container pode já ter subido sem que o Postgres aceite conexões ainda.
async function esperarBanco() {
  const limite = Date.now() + TEMPO_LIMITE_MS;
  while (Date.now() < limite) {
    try {
      await database.query("SELECT 1;");
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 200));
    }
  }
  throw new Error(`o banco não respondeu em ${TEMPO_LIMITE_MS} ms`);
}

async function desligar(processo) {
  if (processo.exitCode !== null || processo.signalCode !== null) return;
  processo.kill("SIGTERM");
  await once(processo, "exit");
}

// Sobe o build de produção (gerado antes pelo `npm test`) e o desliga no fim.
export default async function setup(project) {
  // O `next start` só lê .env.development em modo dev: carregamos aqui as
  // credenciais do banco local, e o processo do servidor as herda.
  process.loadEnvFile(".env.development");
  await esperarBanco();

  const porta = await portaLivre();
  const url = `http://localhost:${porta}`;

  const processo = spawn(
    process.execPath,
    [NEXT_BIN, "start", "--port", String(porta)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await esperarServidor(url, processo);
  } catch (erro) {
    await desligar(processo);
    throw erro;
  }

  project.provide("urlDoServidor", url);

  return () => desligar(processo);
}
