import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { creators, heroBriefs, type CreatorId } from "@/config/site";
import { cn } from "@/utils/cn";

/** Tile centres on a 600 × 600 canvas. The brand card sits at 300, 300. */
const positions: Record<CreatorId, { x: number; y: number; path: string }> = {
  technology: { x: 88, y: 132, path: "M300 300 C 210 300, 190 132, 88 132" },
  fashion: { x: 292, y: 92, path: "M300 300 C 330 230, 270 190, 292 92" },
  lifestyle: { x: 508, y: 150, path: "M300 300 C 400 300, 400 150, 508 150" },
  finance: { x: 92, y: 420, path: "M300 300 C 200 300, 200 420, 92 420" },
  gaming: { x: 306, y: 508, path: "M300 300 C 270 370, 330 420, 306 508" },
  comedy: { x: 512, y: 440, path: "M300 300 C 400 300, 400 440, 512 440" },
};

function CreatorNetwork() {
  const [selected, setSelected] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const brief = heroBriefs[selected];

  // Cycle through the briefs until the visitor picks one.
  useEffect(() => {
    if (!autoPlay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setSelected((index) => (index + 1) % heroBriefs.length),
      3800,
    );
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  return (
    <div className="mx-auto w-full max-w-[36rem] lg:max-w-[min(38rem,calc(100dvh-13rem))]">
      <div className="relative aspect-square">
        <div
          aria-hidden="true"
          className="absolute inset-[18%] rounded-full bg-emerald/15 blur-3xl"
        />
        <svg viewBox="0 0 600 600" fill="none" className="absolute inset-0 size-full" aria-hidden="true">
          {creators.map(({ id }) => {
            const on = brief.matches.includes(id);
            return (
              <g key={id}>
                <path
                  d={positions[id].path}
                  strokeWidth={on ? 2 : 1.25}
                  className={cn(
                    "transition-[stroke] duration-500",
                    on ? "stroke-emerald/50" : "stroke-white/15",
                  )}
                />
                {on && (
                  <path
                    d={positions[id].path}
                    pathLength={1}
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="signal stroke-emerald"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {creators.map(({ id, image, shortLabel }) => {
          const on = brief.matches.includes(id);
          return (
            <div
              key={id}
              className="absolute w-[25%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${positions[id].x / 6}%`, top: `${positions[id].y / 6}%` }}
            >
              <div
                className={cn(
                  "overflow-hidden rounded-xl border bg-coal transition-all duration-700 ease-out-soft sm:rounded-2xl",
                  on
                    ? "scale-105 border-emerald shadow-[0_0_44px_-8px_rgb(0_212_119/0.55)]"
                    : "scale-95 border-white/15",
                )}
              >
                <img
                  src={image}
                  alt=""
                  width={800}
                  height={1000}
                  className={cn(
                    "aspect-[4/4.4] w-full object-cover object-top transition-[filter] duration-700",
                    !on && "brightness-60 grayscale",
                  )}
                />
                <p
                  className={cn(
                    "py-1 text-center text-[0.7rem] font-semibold transition-colors duration-500 sm:py-1.5 sm:text-sm",
                    on ? "bg-emerald text-ink" : "text-mist",
                  )}
                >
                  {shortLabel}
                </p>
              </div>
            </div>
          );
        })}

        <div className="absolute top-1/2 left-1/2 w-[31%] -translate-1/2 rounded-xl bg-white px-2 py-3 text-center text-ink sm:rounded-2xl sm:py-4">
          <p className="text-[0.7rem] text-ink/70 sm:text-sm">Your brand</p>
          <p className="display text-[0.82rem] sm:text-lg">{brief.label}</p>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-3 w-full text-center text-sm text-mist">
          Pick a brand to see which creators fit
        </legend>
        <div className="flex flex-wrap justify-center gap-2">
          {heroBriefs.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={selected === index}
              onClick={() => {
                setAutoPlay(false);
                setSelected(index);
              }}
              className={cn(
                "min-h-11 rounded-lg border px-3.5 text-sm font-medium transition-colors",
                selected === index
                  ? "border-emerald text-white"
                  : "border-white/20 text-mist hover:border-white/50 hover:text-white",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="overflow-hidden">
      <div className="wrap grid items-center gap-14 pt-12 pb-20 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:py-8">
        <div>
          <h1 className="display text-[clamp(2.35rem,4.7vw,4.5rem)]">
            Connecting Brands With The <span className="text-emerald">Right Creators.</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-mist lg:text-xl">
            We help brands grow through strategic influencer partnerships, powerful content, and
            performance-driven campaigns.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn btn-primary">
              Start a Campaign
              <ArrowRight className="size-5" aria-hidden="true" />
            </a>
            <a href="#services" className="btn btn-outline">
              Explore Our Services
            </a>
          </div>
        </div>
        <CreatorNetwork />
      </div>
    </section>
  );
}
