"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Carregado sob demanda: o confete é decorativo e não precisa estar no
// JavaScript inicial da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

// Dispara uma chuva de confete uma única vez, ao carregar a página.
export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    // Respeita quem pediu ao sistema para reduzir animações.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ largura: window.innerWidth, altura: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  if (!tamanho) return null;

  return (
    <ReactConfetti
      width={tamanho.largura}
      height={tamanho.altura}
      recycle={false}
      numberOfPieces={400}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
