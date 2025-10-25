import Image from "next/image";
import FontInter from "../fonts/FontInter";
import styles from "./styles.module.scss";
import format from "date-fns/format";
import ptBR from "date-fns/locale/pt-BR";

export default function Header() {
  const currentDate = format(new Date(), `EEEEEE, d MMMM`, {
    locale: ptBR,
  });
  return (
    <>
      <FontInter>
        <header className={styles.headerContainer}>
          <Image
            src="/podcastr-logo.svg"
            alt="Podcastr Logo"
            width={100}
            height={100}
          />
          <p>O melhor para você ouvir, sempre</p>
          <span>{currentDate}</span>
        </header>
      </FontInter>
    </>
  );
}
