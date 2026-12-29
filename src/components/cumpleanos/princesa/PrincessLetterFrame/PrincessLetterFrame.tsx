import type { ReactNode } from "react";
import { PrincessOrnaments } from "@/components/cumpleanos/princesa/PrincessOrnaments/PrincessOrnaments";
import styles from "./PrincessLetterFrame.module.css";

const corners = ["tl", "tr", "bl", "br"] as const;

export const PrincessLetterFrame = ({ children }: { children: ReactNode }) => (
  <div className={styles.frame}>
    {corners.map((corner) => (
      <span
        key={corner}
        className={styles.corner}
        data-corner={corner}
        aria-hidden="true"
      >
        <PrincessOrnaments kind="corner" className="w-full" />
      </span>
    ))}
    <PrincessOrnaments kind="crown" className={styles.crest} />
    <div className={styles.inner}>{children}</div>
  </div>
);
