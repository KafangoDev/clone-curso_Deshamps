"use client";

import dynamic from "next/dynamic";
import { startTransition, useEffect, useState } from "react";

// Carregado sob demanda: o confete é decorativo e não precisa estar no
// JavaScript inicial da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

// Objeto estável, para não criar um novo `style` a cada renderização.
const ESTILO = { position: "fixed", inset: 0, pointerEvents: "none" };

// Dispara uma chuva de confete uma única vez, ao carregar a página.
export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    // Respeita quem pediu ao sistema para reduzir animações.
    if (terminou) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const medir = () => ({
      largura: window.innerWidth,
      altura: window.innerHeight,
    });
    setTamanho(medir());

    // Redimensionar não é urgente: marca como transição para não travar a UI.
    const atualizar = () => startTransition(() => setTamanho(medir()));
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  // Ao fim da animação, remove o canvas da tela e o listener de resize.
  if (!tamanho || terminou) return null;

  return (
    <ReactConfetti
      width={tamanho.largura}
      height={tamanho.altura}
      recycle={false}
      numberOfPieces={400}
      style={ESTILO}
      onConfettiComplete={() => setTerminou(true)}
    />
  );
}
