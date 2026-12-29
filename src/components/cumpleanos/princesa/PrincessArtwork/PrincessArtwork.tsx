import { cn } from "@/libs/cn";
import styles from "./PrincessArtwork.module.css";
import type { PrincessArtworkProps } from "./PrincessArtwork.types";

export const PrincessArtwork = ({
  guests,
  opening = false,
}: PrincessArtworkProps) => (
  <span
    aria-hidden="true"
    className={cn(styles.card, opening && styles.opening)}
  >
    <span className={styles.velvet} />
    <span className={styles.door} data-side="left" />
    <span className={styles.door} data-side="right" />
    <span className={styles.face}>
      <span className={styles.crest}>XV</span>
      <span className={styles.rule} />
      <span className={styles.invite}>Una invitación de gala</span>
      <span className={styles.medallion}>
        <span className={styles.medallionInner}>XV</span>
      </span>
      <span className={styles.recipient}>Para {guests}</span>
    </span>
  </span>
);
