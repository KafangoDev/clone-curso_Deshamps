import { describe, expect, inject, test } from "vitest";

const urlDoServidor = inject("urlDoServidor");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const resposta = await fetch(`${urlDoServidor}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = new Date(corpo.atualizado_em).toISOString();
    expect(corpo.atualizado_em).toBe(atualizadoEm);
    expect(Date.now() - Date.parse(atualizadoEm)).toBeLessThan(60_000);

    const banco = corpo.dependencias.banco_de_dados;
    expect(banco.versao).toBe("19.0");
    expect(banco.max_conexoes).toBe(100);
    // Só a conexão aberta pela própria rota para fazer a contagem.
    expect(banco.conexoes_abertas).toBe(1);
  });

  test("responde com JSON", async () => {
    const resposta = await fetch(`${urlDoServidor}/api/v1/status`);
    await resposta.json();
  });
});
