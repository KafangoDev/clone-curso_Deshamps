import Link from "next/link";
import styles from "./cartas.module.css";

export default function CartaLayout({ children }) {
  return (
    <div className={styles.carta}>
      <main>{children}</main>
      <Link href="/">← Voltar</Link>
    </div>
  );
}
