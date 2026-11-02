import Link from "next/link";
import styles from "./page.module.css";

export const metadata = { title: "Lista de Nomes" };

export default function Home() {
  return (
    <ul className={styles.lista}>
      <li><Link href="/kelly">Kelly</Link></li>
      <li><Link href="/caua">Cauã</Link></li>
      <li><Link href="/maria-elisa">Maria Elisa</Link></li>
    </ul>
  );
}
