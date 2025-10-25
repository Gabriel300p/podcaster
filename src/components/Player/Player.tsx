import Image from "next/image";
import FontInter from "../fonts/FontInter";
import FontLexend from "../fonts/FontLexend";
import styles from "./styles.module.scss";

export default function Player() {
  return (
    <FontInter>
      <div className={styles.playerContainer}>
        <header>
          <Image
            src="/playing.svg"
            alt="Tocando agora"
            width={35}
            height={35}
          />
          <FontLexend>
            <strong>Tocando agora</strong>
          </FontLexend>
        </header>
        <div className={styles.emptyPlayer}>
          <FontLexend>
            <strong>Selecione um podcast para ouvir</strong>
          </FontLexend>
        </div>
        <footer>
          <div className={styles.progress}>
            <span>00:00</span>
            <div className={styles.emptySlider} />
            <span>00:00</span>
            <div className={styles.buttons}>
              <button type="button">
                <Image
                  src="/shuffle.svg"
                  alt="Embaralhar"
                  width={35}
                  height={35}
                />
              </button>
              <button type="button">
                <Image
                  src="/play-previous.svg"
                  alt="Tocar Anterior"
                  width={35}
                  height={35}
                />
              </button>
              <button type="button" className={styles.playButton}>
                <Image src="/play.svg" alt="Tocar" width={35} height={35} />
              </button>
              <button type="button" className={styles.playButton}>
                <Image
                  src="/play-next.svg"
                  alt="Tocar Próxima"
                  width={35}
                  height={35}
                />
              </button>
            </div>
          </div>
        </footer>
      </div>
    </FontInter>
  );
}
