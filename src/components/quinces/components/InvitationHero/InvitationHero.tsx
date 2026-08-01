import { cn } from "@/libs/cn";
import {
  INVITATION_HERO_CLASSES,
  INVITATION_HERO_NAME_CLASSES,
  INVITATION_HERO_SUBTITLE,
  INVITATION_HERO_SUBTITLE_CLASSES,
} from "./InvitationHero.constants";
import { getHeroSubtitle } from "./InvitationHero.helpers";
import type { InvitationHeroProps } from "./InvitationHero.types";

export const InvitationHero = ({
  nombre,
  subtitulo = INVITATION_HERO_SUBTITLE,
}: InvitationHeroProps) => {
  const heroSubtitle = getHeroSubtitle(subtitulo);

  return (
    <header className={cn(INVITATION_HERO_CLASSES)}>
      {heroSubtitle ? (
        <p className={INVITATION_HERO_SUBTITLE_CLASSES}>{heroSubtitle}</p>
      ) : null}
      <h1 className={INVITATION_HERO_NAME_CLASSES}>{nombre}</h1>
    </header>
  );
};
