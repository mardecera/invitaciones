import type { BirthdayData } from "@/types/invitacion.types";

export type PrincessDetailsProps = {
  birthday: BirthdayData & { dressCode: string };
};
