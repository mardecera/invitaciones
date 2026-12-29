export type InvitationData = {
  name: string;
  message: string;
  venue: string;
  // Fecha y hora locales del evento, sin conversión a la zona del servidor.
  date: `${number}-${number}-${number}`;
  time: `${number}:${number}`;
};

export type BirthdayData = InvitationData & {
  age: number;
  guests: string;
  passes: number;
  address: string;
  gifts: readonly string[];
  dressCode?: string;
};
