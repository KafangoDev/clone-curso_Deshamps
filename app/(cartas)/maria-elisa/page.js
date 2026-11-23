import Image from "next/image";
import fundo from "../../../assets/maria-elisa-fundo.jpg";
import styles from "../cartas.module.css";

export const metadata = { title: "Cartinha para Maria Elisa" };

export default function MariaElisa() {
  return (
    <>
      <div className={styles.fundo}>
        <Image
          src={fundo}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          style={{ objectPosition: "60% 58%" }} /* rostos acima da carta */
        />
      </div>

      <p>Maria Elisa,</p>

      <p>
        Faz cinco meses que o papai está aqui na Inglaterra, trabalhando, e não
        passa um dia sem que eu pense em você. Estou morrendo de saudades do seu
        sorriso, dos seus abraços e da sua alegria.
      </p>

      <p>
        Fico imaginando você brincando na rua com suas amigas, deslizando de
        patins e pedalando sua bicicleta bem rápido, com o vento no rosto.
        Continue se divertindo muito e tomando cuidado, tá bom?
      </p>

      <p>
        Quero que você saiba que eu te amo mais do que todas as estrelas do céu.
        Mesmo longe, meu coração está sempre pertinho do seu.
      </p>

      <p>
        Falta pouco agora! Em breve estarei de volta, e vamos tocar violino
        juntos e cantar bem alto, do jeitinho que a gente gosta. Já estou
        contando os dias.
      </p>

      <p className={styles.assinatura}>
        Com todo o meu amor,
        <br />
        Papai ❤️
      </p>
    </>
  );
}
