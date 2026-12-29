import { agency, founder, stats, statsNote } from "@/config/site";
import { Counter, Reveal } from "./Motion";

export function About() {
  return (
    <section id="about" className="section border-t border-line">
      <div className="wrap">
        <Reveal className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <h2 className="display h2">We Turn Influence Into Impact.</h2>
          <div className="max-w-[36rem] space-y-4 text-lg leading-relaxed text-mist">
            <p className="text-white">{agency.summary}</p>
            <p>
              We plan the campaign, find the creators and manage the work through to the final
              report, across technology, finance, lifestyle, comedy, fashion and gaming.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-16 lg:mt-24">
          <dl className="grid grid-cols-2 gap-x-6 border-t border-line lg:grid-cols-[1fr_1.35fr_1fr_1fr] lg:gap-x-0">
            {stats.map(({ value, suffix, label }) => (
              <div
                key={label}
                className="flex flex-col-reverse justify-end gap-3 border-b border-line py-8 lg:border-b-0 lg:border-l lg:px-7 lg:first:border-l-0 lg:first:pl-0"
              >
                <dt className="text-mist">{label}</dt>
                <dd className="display text-[clamp(2.4rem,5.4vw,5.2rem)] leading-none">
                  <Counter value={value} suffix={suffix} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-mist">{statsNote}</p>
        </Reveal>

        <Founder />
      </div>
    </section>
  );
}

function Founder() {
  return (
    <Reveal className="mt-20 lg:mt-32">
      <article
        id="founder"
        className="grid overflow-hidden rounded-3xl border border-line bg-black md:grid-cols-[0.8fr_1.2fr]"
      >
        <div className="relative aspect-[4/4.2] overflow-hidden bg-coal md:aspect-auto md:min-h-[34rem]">
          {founder.photo ? (
            <img
              src={founder.photo}
              alt={`${founder.name}, ${founder.designation}`}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_110%,rgb(0_212_119/0.28),transparent_62%)]">
              <svg
                viewBox="0 0 200 240"
                fill="none"
                className="absolute bottom-0 w-[82%] stroke-emerald/60"
                aria-hidden="true"
              >
                <circle cx="100" cy="92" r="42" />
                <path d="M12 241c0-54 38-84 88-84s88 30 88 84" />
              </svg>
              <p className="absolute top-6 left-6 text-sm text-mist">Founder portrait to be added</p>
            </div>
          )}
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-16">
          <h2 className="text-xl font-semibold text-emerald">{founder.heading}</h2>
          <h3 className="display mt-5 text-[clamp(3.2rem,8vw,7rem)]">{founder.name}</h3>
          <p className="mt-3 text-lg font-medium">{founder.designation}</p>
          <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-mist">
            {founder.description}
          </p>
        </div>
      </article>
    </Reveal>
  );
}
