import { describe, expect, inject, test } from "vitest";

const urlDoServidor = inject("urlDoServidor");

describe("home", () => {
  test("retorna 200 e mostra o aviso de construção", async () => {
    const resposta = await fetch(`${urlDoServidor}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toContain("Em construção");
  });
});

describe("endereço inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlDoServidor}/pagina-que-nao-existe`);
    await resposta.body?.cancel();

    expect(resposta.status).toBe(404);
  });
});
