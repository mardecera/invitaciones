import type { BirthdayData } from "@/types/invitacion.types";

export const princessBirthday = {
  name: "Isabella",
  age: 15,
  guests: "Camila y Renata",
  passes: 2,
  message:
    "Quiero celebrar mis quince años como una noche de gala: música suave, luces doradas y las personas que más quiero. Me encantaría que me acompañaras.",
  date: "2027-11-14",
  time: "18:30",
  venue: "Salón Crystal Garden",
  address: "Av. de las Rosas 18, Ciudad de México",
  dressCode: "Gala en tonos pastel: lila, rosa empolvado o dorado suave.",
  gifts: [
    "Un diario con dedicatoria",
    "Joyería delicada",
    "Un ramo de lisianto",
  ],
} satisfies BirthdayData & { dressCode: string };
