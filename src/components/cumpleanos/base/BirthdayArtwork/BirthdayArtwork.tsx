import Image from "next/image";
import styles from "./BirthdayArtwork.module.css";
import type { BirthdayArtworkProps } from "./BirthdayArtwork.types";

export const BirthdayArtwork = ({ guests, sealRef }: BirthdayArtworkProps) => (
  <span aria-hidden="true" className={styles.envelope}>
    <span className={styles.back} />
    <span className={styles.pocket}>
      <span className={styles.fold} />
      <span className={styles.recipient}>Para {guests}</span>
    </span>
    <span className={styles.flap}>
      <span className={styles.trim} />
    </span>
    <span className={styles.seal}>
      <Image
        ref={sealRef}
        src="/cumpleanos/sello.png"
        alt=""
        fill
        unoptimized
        preload
      />
    </span>
  </span>
);
