import Image from "next/image";
import Link from "next/link";
import foto from "../assets/IMG_3814.jpg";
import styles from "./page.module.css";

export const metadata = { title: "Lista de Nomes" };

const nomes = [
  { href: "/kelly", nome: "Kelly" },
  { href: "/caua", nome: "Cauã" },
  { href: "/maria-elisa", nome: "Maria Elisa" },
];

export default function Home() {
  return (
    <main className={styles.pagina}>
      {/* Fundo: a mesma foto, desfocada e escurecida */}
      <Image src={foto} alt="" fill priority sizes="100vw" className={styles.fundo} />
      <div className={styles.veu} />

      {/* Celular: menu suspenso no canto superior direito */}
      <details className={styles.menu}>
        <summary aria-label="Abrir menu de cartas">
          <span className={styles.hamburguer} aria-hidden="true" />
        </summary>
        <ul className={styles.menuLista}>
          {nomes.map(({ href, nome }) => (
            <li key={href}>
              <Link href={href}>{nome}</Link>
            </li>
          ))}
        </ul>
      </details>

      <figure className={styles.moldura}>
        <Image
          src={foto}
          alt="Foto da família"
          fill
          priority
          placeholder="blur"
          sizes="(max-width: 640px) 100vw, 1100px"
          className={styles.foto}
        />
      </figure>

      <section className={styles.conteudo}>
        <h1 className={styles.titulo}>Uma carta para cada um</h1>
        <ul className={styles.lista}>
          {nomes.map(({ href, nome }) => (
            <li key={href}>
              <Link href={href} className={styles.botao}>
                {nome}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
