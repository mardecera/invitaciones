"use client";

import { BirthdayArtwork } from "@/components/cumpleanos/base/BirthdayArtwork/BirthdayArtwork";
import { cn } from "@/libs/cn";
import styles from "./BirthdayInvitation.module.css";
import type { BirthdayInvitationProps } from "./BirthdayInvitation.types";
import { useBirthdayEnvelope } from "./useBirthdayEnvelope";

export const BirthdayInvitation = ({
  title,
  guests,
  children,
  footer,
}: BirthdayInvitationProps) => {
  const { phase, stage, canvas, seal, heading, open } = useBirthdayEnvelope();
  const isOpen = phase === "open";

  return (
    <>
      <div
        ref={stage}
        className={cn(
          "@container relative isolate w-full max-w-125",
          !isOpen && "mb-14",
        )}
      >
        <article
          hidden={phase === "closed"}
          aria-hidden={phase === "opening"}
          className={cn(
            "bg-birthday-paper px-7 py-12 shadow-birthday outline outline-birthday-gold/60 -outline-offset-3 sm:px-12",
            phase === "opening" && styles.letter,
          )}
        >
          <span aria-hidden="true" className="text-2xl text-birthday-gold">
            ✦
          </span>
          <h1
            ref={heading}
            tabIndex={-1}
            className="mt-3 text-4xl text-birthday-coral italic tracking-tight outline-none sm:text-5xl"
          >
            {title}
          </h1>
          {children}
        </article>
        {!isOpen && (
          <button
            type="button"
            className="relative block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-birthday-coral"
            aria-label={`Romper el sello de cera y abrir el sobre: ${title}`}
            aria-disabled={phase === "opening"}
            onClick={open}
          >
            <BirthdayArtwork guests={guests} sealRef={seal} />
            <canvas
              ref={canvas}
              className="pointer-events-none absolute inset-0 z-10 size-full drop-shadow-md"
            />
            <span
              className={cn(
                "absolute inset-x-0 top-full mt-6 flex items-center justify-center gap-4 text-lg italic",
                phase === "opening" && "invisible",
              )}
            >
              <span aria-hidden="true">✦</span>Toca el sello para abrir
              <span aria-hidden="true">✦</span>
            </span>
          </button>
        )}
      </div>
      {isOpen && footer}
    </>
  );
};
