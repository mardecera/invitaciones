import { PrincessOrnaments } from "@/components/cumpleanos/princesa/PrincessOrnaments/PrincessOrnaments";
import { cn } from "@/libs/cn";
import { weekdays } from "./PrincessDetails.constants";
import { getCalendar } from "./PrincessDetails.helpers";
import type { PrincessDetailsProps } from "./PrincessDetails.types";

export const PrincessDetails = ({ birthday }: PrincessDetailsProps) => {
  const calendar = getCalendar(birthday.date);

  return (
    <>
      <div className="princess-reveal">
        <p className="mx-auto mt-5 max-w-sm text-center text-lg leading-relaxed italic">
          {birthday.message}
        </p>
        <PrincessOrnaments kind="gala" />
      </div>

      <section className="princess-reveal my-8 text-center">
        <PrincessOrnaments kind="divider" />
        <h2 className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-princess-gold">
          Invitados
        </h2>
        <p className="mt-2 text-xl italic">
          Para {birthday.guests} · {birthday.passes}{" "}
          {birthday.passes === 1 ? "pase" : "pases"}
        </p>
      </section>

      <section className="princess-reveal text-center">
        <h2 className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-princess-gold">
          Reserva la fecha
        </h2>
        <time
          className="mt-3 block text-2xl first-letter:uppercase"
          dateTime={`${birthday.date}T${birthday.time}`}
        >
          {calendar.label}
        </time>
        <p className="mt-1 text-princess-lilac italic">{birthday.time} h</p>
        <div
          aria-hidden="true"
          className="mx-auto mt-6 grid max-w-80 grid-cols-7 place-items-center gap-y-2 text-sm tabular-nums"
        >
          {weekdays.map((weekday) => (
            <span
              key={weekday}
              className="mb-1 font-sans text-[0.65rem] font-semibold uppercase tracking-wider text-princess-gold"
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
                "grid aspect-square w-full max-w-8 place-items-center",
                day === calendar.selectedDay &&
                  "rounded-full border border-princess-gold text-princess-lilac",
              )}
            >
              {day}
            </span>
          ))}
        </div>
      </section>

      <section className="princess-reveal my-9 text-center">
        <PrincessOrnaments kind="divider" />
        <h2 className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-princess-gold">
          Vestuario
        </h2>
        <PrincessOrnaments kind="gown" />
        <p className="mt-3 text-lg leading-relaxed">{birthday.dressCode}</p>
      </section>

      <section className="princess-reveal my-9 text-center">
        <h2 className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-princess-gold">
          Lugar
        </h2>
        <PrincessOrnaments kind="venue" />
        <p className="mt-3 text-xl italic">{birthday.venue}</p>
        <p className="mt-1 text-princess-ink/80">{birthday.address}</p>
      </section>

      <section className="princess-reveal border-t border-princess-gold/35 pt-8 text-center">
        <h2 className="font-sans text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-princess-gold">
          Ideas de regalo
        </h2>
        <ul className="mt-4 space-y-2 italic">
          {birthday.gifts.map((gift) => (
            <li key={gift}>{gift}</li>
          ))}
        </ul>
      </section>

      <div className="princess-reveal">
        <PrincessOrnaments kind="roses" className="mt-10" />
      </div>
    </>
  );
};
