import { testimonials } from "@/config/site";
import { cn } from "@/utils/cn";
import { Reveal } from "./Motion";

export function Testimonials() {
  return (
    <section id="testimonials" className="section border-t border-line">
      <div className="wrap">
        <Reveal>
          <h2 className="display h2 max-w-[50rem]">Real words, once they're earned.</h2>
          <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-mist">
            We only publish feedback that a client or creator has approved.
          </p>
        </Reveal>
        <Reveal className="mt-14 grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:gap-6">
          {testimonials.map(({ quote, name, role, isPlaceholder }, index) => (
            <figure
              key={quote}
              className={cn(
                "flex flex-col justify-between gap-10 rounded-3xl border p-7 sm:p-9",
                index === 0 && "lg:row-span-2 lg:p-12",
                isPlaceholder ? "border-dashed border-white/25" : "border-line bg-coal",
              )}
            >
              <blockquote
                className={cn(
                  "text-balance",
                  index === 0
                    ? "text-[clamp(1.5rem,2.7vw,2.4rem)] leading-snug font-medium"
                    : "text-xl leading-snug",
                )}
              >
                {quote}
              </blockquote>
              <figcaption>
                <p className="font-semibold">{name}</p>
                <p className="mt-1 text-sm text-mist">{role}</p>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
