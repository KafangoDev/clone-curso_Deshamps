import { Suspense } from "react";
import Confete from "./Confete";
import styles from "./page.module.css";

export const metadata = { title: "TabNews em construção" };

// Lê a API a cada acesso, sem cache.
export const dynamic = "force-dynamic";

const URL_TABNEWS = "https://www.tabnews.com.br";

// Tempo máximo de espera pela API antes de desistir e mostrar o aviso.
const TEMPO_LIMITE_MS = 3000;

// O total de conteúdos vem no cabeçalho de paginação da API pública.
async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?per_page=1&strategy=new`,
      { cache: "no-store", signal: AbortSignal.timeout(TEMPO_LIMITE_MS) },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

// Componente assíncrono separado: o resto da página é enviado na hora
// e o total chega via streaming quando a API responder.
async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();

  if (total === null) {
    return "Não foi possível carregar o total de conteúdos agora.";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  throw new Error("Home quebrada de propósito para testar o CI");
  return (
    <main className={styles.pagina}>
      <Confete />

      <section className={styles.conteudo}>
        <span className={styles.selo}>🚧 Em construção</span>
        <h1 className={styles.titulo}>
          Estamos neste exato momento reconstruindo a TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </h1>

        <p className={styles.total} aria-live="polite">
          <Suspense
            fallback={
              <>
                <strong className={styles.carregando}>…</strong> carregando
                conteúdos publicados
              </>
            }
          >
            <TotalDeConteudos />
          </Suspense>
        </p>

        <a
          href={URL_TABNEWS}
          className={styles.botao}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visitar o TabNews oficial
        </a>
      </section>
    </main>
  );
}
