"use client";

import { PrincessArtwork } from "@/components/cumpleanos/princesa/PrincessArtwork/PrincessArtwork";
import { PrincessLetterFrame } from "@/components/cumpleanos/princesa/PrincessLetterFrame/PrincessLetterFrame";
import { cn } from "@/libs/cn";
import styles from "./PrincessInvitation.module.css";
import type { PrincessInvitationProps } from "./PrincessInvitation.types";
import { usePrincessEnvelope } from "./usePrincessEnvelope";

export const PrincessInvitation = ({
  title,
  guests,
  children,
  footer,
}: PrincessInvitationProps) => {
  const { phase, heading, open } = usePrincessEnvelope();
  const isOpen = phase === "open";

  return (
    <>
      <div
        className={cn("relative isolate w-full max-w-125", !isOpen && "mb-14")}
      >
        <article
          hidden={phase === "closed"}
          aria-hidden={phase === "opening"}
          data-reveal={isOpen || undefined}
          className={cn(
            "bg-princess-paper text-princess-ink shadow-princess",
            phase === "opening" && styles.letterReveal,
          )}
        >
          <PrincessLetterFrame>
            <div>
              <h1
                ref={heading}
                tabIndex={-1}
                className="princess-reveal text-center text-4xl text-princess-lilac italic tracking-tight outline-none sm:text-5xl"
              >
                {title}
              </h1>
              {children}
            </div>
          </PrincessLetterFrame>
        </article>
        {!isOpen && (
          <button
            type="button"
            className={cn(
              "relative block w-full cursor-pointer text-princess-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-princess-gold",
              phase === "opening" && "absolute inset-x-0 top-0",
            )}
            aria-label={`Abrir la invitación de gala: ${title}`}
            aria-disabled={phase === "opening"}
            onClick={open}
          >
            <PrincessArtwork guests={guests} opening={phase === "opening"} />
            <span
              className={cn(
                "absolute inset-x-0 top-full mt-6 flex items-center justify-center gap-4 text-lg italic text-princess-gold",
                phase === "opening" && "invisible",
              )}
            >
              Toca el medallón para abrir
            </span>
          </button>
        )}
      </div>
      {isOpen && footer}
    </>
  );
};
