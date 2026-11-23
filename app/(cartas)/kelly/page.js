import Image from "next/image";
import fundo from "../../../assets/kelly-fundo.jpg";
import styles from "../cartas.module.css";

export const metadata = { title: "Carta para Kelly" };

export default function Kelly() {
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
        />
      </div>

      <p>Minha querida esposa Kelly,</p>

      <p>
        São cinco meses longe de você, e a cada dia percebo o quanto você é
        forte e o quanto sou abençoado por ter você ao meu lado.
      </p>

      <p>
        Sei que não está sendo fácil. Você está segurando todas as pontas
        sozinha: a casa, a educação dos nossos filhos, a escola, a igreja, os
        exames, as consultas médicas. E ainda carrega no coração a preocupação
        com a cirurgia da Maria Elisa. Queria muito estar aí para dividir esse
        peso com você, segurar sua mão e dizer que vai dar tudo certo. Mesmo
        daqui, estou orando por ela e por você todos os dias.
      </p>

      <p>
        Obrigado por tudo. Obrigado por cuidar dos nossos filhos com tanto amor,
        por mantê-los perto de Deus e por ser o porto seguro da nossa família
        enquanto estou longe. Nada disso passa despercebido. Eu vejo, eu sei e
        admiro você ainda mais por isso.
      </p>

      <p>
        Lembre-se de que tudo isso tem um propósito. É por nós, pelo nosso
        futuro, pela nossa família. E falta pouco, meu amor. Logo, logo estarei
        de volta para te abraçar, cuidar de você e voltar a dividir a vida lado
        a lado.
      </p>

      <p className={styles.assinatura}>Te amo hoje e sempre.❤️</p>
      <p className={styles.assinatura}>Murilo</p>
    </>
  );
}
