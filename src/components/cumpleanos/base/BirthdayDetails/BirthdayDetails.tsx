import Image from "next/image";
import { cn } from "@/libs/cn";
import { weekdays } from "./BirthdayDetails.constants";
import { getCalendar } from "./BirthdayDetails.helpers";
import type { BirthdayDetailsProps } from "./BirthdayDetails.types";

export const BirthdayDetails = ({ birthday }: BirthdayDetailsProps) => {
  const calendar = getCalendar(birthday.date);

  return (
    <>
      <p className="mx-auto mt-5 max-w-sm text-lg leading-relaxed">
        {birthday.message}
      </p>

      <section className="my-8 border-y border-dashed border-birthday-gold/60 py-5">
        <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-birthday-coral">
          Invitados
        </h2>
        <p className="mt-2 text-xl italic">
          Para {birthday.guests} · {birthday.passes}{" "}
          {birthday.passes === 1 ? "pase" : "pases"}
        </p>
      </section>

      <section>
        <h2 className="text-3xl text-birthday-coral italic">
          Reserva la fecha
        </h2>
        <time
          className="mt-3 block first-letter:uppercase"
          dateTime={`${birthday.date}T${birthday.time}`}
        >
          {calendar.label} · {birthday.time} h
        </time>
        <div
          aria-hidden="true"
          className="mx-auto mt-6 grid max-w-80 grid-cols-7 place-items-center gap-y-1 text-sm tabular-nums"
        >
          {weekdays.map((weekday) => (
            <span
              key={weekday}
              className="mb-1 font-sans text-xs font-semibold text-birthday-coral"
            >
              {weekday}
            </span>
          ))}
          {calendar.days.map((day) => (
            <span
              key={day}
              style={
                day === 1
                  ? { gridColumnStart: calendar.firstColumn }
                  : undefined
              }
              className={cn(
                "grid aspect-square w-full max-w-9 place-items-center",
                day === calendar.selectedDay &&
                  "rounded-full bg-birthday-coral text-birthday-paper",
              )}
            >
              {day}
            </span>
          ))}
        </div>
      </section>

      <section className="my-9">
        <span aria-hidden="true" className="text-birthday-gold">
          ✦
        </span>
        <h2 className="mt-4 text-3xl text-birthday-coral italic">
          Nos vemos en
        </h2>
        <p className="mt-3 text-xl">{birthday.venue}</p>
        <p className="mt-1">{birthday.address}</p>
      </section>

      <section className="border-t border-birthday-gold/50 pt-8">
        <h2 className="text-3xl text-birthday-coral italic">
          Ideas de regalos
        </h2>
        <ul className="mt-4 space-y-2">
          {birthday.gifts.map((gift) => (
            <li key={gift}>{gift}</li>
          ))}
        </ul>
      </section>
      <Image
        className="mx-auto mt-8"
        src="/cumpleanos/pastel.png"
        alt=""
        width={94}
        height={103}
      />
    </>
  );
};
