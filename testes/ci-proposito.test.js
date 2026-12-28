import { describe, expect, test, vi } from "vitest";

const variavelNaoUsada = "proposito";

describe("verificação do CI", () => {
  test("usa mock", () => {
    const buscar = vi.fn();
    expect(buscar).toBeDefined();
  });

  test("expect que nunca é executado", () => {
    const afirmar = () => {
      expect(true).toBe(true);
    };

    void afirmar;
  });
});
