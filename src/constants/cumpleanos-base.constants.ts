import type { BirthdayData } from "@/types/invitacion.types";

export const birthday = {
  name: "Sofía",
  age: 30,
  guests: "Ana y Luis",
  passes: 2,
  message:
    "Quiero empezar esta nueva década con una mesa larga, buena música y las personas que más quiero. ¡Me encantaría que estuvieran ahí!",
  date: "2027-06-12",
  time: "19:00",
  venue: "Jardín de las Camelias",
  address: "Calle de las Flores 28, Ciudad de México",
  gifts: [
    "Un libro con dedicatoria",
    "Una planta para mi balcón",
    "Un vinilo para bailar",
  ],
} satisfies BirthdayData;
