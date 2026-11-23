"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";

// Carregado sob demanda: o confete é decorativo e não precisa estar no
// JavaScript inicial da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

// Objeto estável, para não criar um novo `style` a cada renderização.
const ESTILO = { position: "fixed", inset: 0, pointerEvents: "none" };

const MOVIMENTO_REDUZIDO = "(prefers-reduced-motion: reduce)";

function assinarResize(avisar) {
  window.addEventListener("resize", avisar);
  return () => window.removeEventListener("resize", avisar);
}

function assinarMovimentoReduzido(avisar) {
  const consulta = window.matchMedia(MOVIMENTO_REDUZIDO);
  consulta.addEventListener("change", avisar);
  return () => consulta.removeEventListener("change", avisar);
}

// No servidor não há janela: devolve null e o confete só aparece no cliente.
const noServidor = () => null;

// Dispara uma chuva de confete uma única vez, ao carregar a página.
export default function Confete() {
  const [terminou, setTerminou] = useState(false);

  // Ao fim da animação, desmonta a chuva: some o canvas e os listeners.
  if (terminou) return null;

  return <Chuva aoTerminar={() => setTerminou(true)} />;
}

function Chuva({ aoTerminar }) {
  // Lê o tamanho da janela direto do navegador, sem setState em efeito.
  const largura = useSyncExternalStore(
    assinarResize,
    () => window.innerWidth,
    noServidor,
  );
  const altura = useSyncExternalStore(
    assinarResize,
    () => window.innerHeight,
    noServidor,
  );
  // Respeita quem pediu ao sistema para reduzir animações.
  const reduzirMovimento = useSyncExternalStore(
    assinarMovimentoReduzido,
    () => window.matchMedia(MOVIMENTO_REDUZIDO).matches,
    noServidor,
  );

  if (largura === null || reduzirMovimento !== false) return null;

  return (
    <ReactConfetti
      width={largura}
      height={altura}
      recycle={false}
      numberOfPieces={400}
      style={ESTILO}
      onConfettiComplete={aoTerminar}
    />
  );
}
