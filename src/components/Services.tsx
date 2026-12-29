import type { MouseEvent } from "react";
import {
  ChartNoAxesColumnIncreasing,
  Clapperboard,
  Handshake,
  ListChecks,
  Megaphone,
  UserRoundSearch,
  type LucideIcon,
} from "lucide-react";
import { services, type ServiceIcon } from "@/config/site";
import { Reveal } from "./Motion";

const icons: Record<ServiceIcon, LucideIcon> = {
  campaign: Megaphone,
  discovery: UserRoundSearch,
  collaboration: Handshake,
  content: Clapperboard,
  management: ListChecks,
  reporting: ChartNoAxesColumnIncreasing,
};

/** Moves each card's soft green light to follow the pointer. */
function trackPointer(event: MouseEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
}

export function Services() {
  return (
    <section id="services" className="section bg-coal">
      <div className="wrap">
        <Reveal className="max-w-[52rem]">
          <h2 className="display h2">Everything a creator campaign needs.</h2>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-mist">
            Hand us the whole campaign, or only the part your team doesn't have time for.
          </p>
        </Reveal>

        <Reveal className="mt-14 lg:mt-20">
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-[#2a2f2b] md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon, title, text }) => {
              const Icon = icons[icon];
              return (
                <li
                  key={title}
                  onMouseMove={trackPointer}
                  className="group relative bg-ink p-7 sm:p-9"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(20rem_circle_at_var(--x,50%)_var(--y,50%),rgb(0_212_119/0.16),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative">
                    <Icon
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="size-9 text-emerald transition-transform duration-500 ease-out-soft group-hover:-translate-y-1"
                    />
                    <h3 className="mt-10 text-xl font-semibold text-balance lg:mt-16 lg:text-2xl">
                      {title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-mist">{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
