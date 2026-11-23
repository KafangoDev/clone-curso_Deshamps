import Image from "next/image";
import fundo from "../../../assets/caua-fundo.jpg";
import styles from "../cartas.module.css";

export const metadata = { title: "Carta para Cauã" };

export default function Caua() {
  return (
    <>
      {/* inicioBaixo: a carta começa mais abaixo, para caber os quatro rostos.
          fotoInteira: em telas largas mostra a foto inteira, sem cortar cabeças */}
      <div
        className={`${styles.fundo} ${styles.inicioBaixo} ${styles.fotoInteira}`}
      >
        <Image
          src={fundo}
          alt=""
          fill
          sizes="100vw"
          className={styles.desfoque}
        />
        <Image
          src={fundo}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className={styles.principal}
          style={{ objectPosition: "70% 49%" }}
        />
      </div>

      <p>Cauã,</p>

      <p>
        Faz cinco meses que estou aqui na Inglaterra, e a saudade aperta todos
        os dias. Mas, junto com ela, vem um orgulho enorme de você.
      </p>

      <p>
        Fico sabendo das notícias aí de casa e vejo o homem que você está se
        tornando. Faculdade, trabalho, e ainda segurando as pontas na minha
        ausência: trocou lâmpada, trocou a câmara de ar da bicicleta, e ajudou
        na bóia da caixa d’água (tudo bem, foi sua mãe que trocou, mas você
        estava lá ajudando).
      </p>

      <p>
        Pode parecer coisa pequena, mas não é. É assim que um homem se forma:
        assumindo responsabilidade, cuidando de quem ama e não fugindo do que
        precisa ser feito. Você está fazendo tudo isso, e eu não poderia estar
        mais orgulhoso.
      </p>

      <p>
        Obrigado por cuidar da sua mãe e da sua irmã enquanto estou longe. Isso
        me dá muita tranquilidade para estar aqui.
      </p>

      <p>
        Continue firme nos estudos e no trabalho, mas não esqueça de descansar e
        aproveitar também. Em breve estarei de volta.
      </p>

      <p>Te amo muito, filho.</p>

      <p className={styles.assinatura}>
        Um forte abraço,
        <br />
        Pai
      </p>
    </>
  );
}
