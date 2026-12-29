import { campaigns, type Campaign } from "@/config/site";
import { Reveal } from "./Motion";

function CampaignCard({ title, category, objective, image, alt, isConcept, brand, results }: Campaign) {
  return (
    <article className="group grid overflow-hidden rounded-3xl border border-line bg-ink transition-[border-color,box-shadow] duration-500 hover:border-emerald/70 hover:shadow-[0_30px_80px_-40px_rgb(0_212_119/0.5)] lg:grid-cols-[1.45fr_1fr]">
      <div className="aspect-[3/2] overflow-hidden">
        <img
          src={image}
          alt={alt}
          width={1400}
          height={933}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-1000 ease-out-soft group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col p-6 sm:p-9 lg:p-11">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <p className="font-semibold text-emerald">{category}</p>
          {isConcept && (
            <p className="rounded-md border border-white/25 px-2.5 py-1">Sample concept</p>
          )}
        </div>
        <h3 className="display mt-8 text-[clamp(1.7rem,2.7vw,2.5rem)] lg:mt-auto">{title}</h3>
        <dl className="mt-6 space-y-4 border-t border-line pt-6">
          {brand && <Detail term="Brand" text={brand} />}
          <Detail term="Objective" text={objective} />
          {results && <Detail term="Results" text={results} />}
        </dl>
      </div>
    </article>
  );
}

function Detail({ term, text }: { term: string; text: string }) {
  return (
    <div>
      <dt className="text-sm font-semibold">{term}</dt>
      <dd className="mt-1.5 leading-relaxed text-mist">{text}</dd>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="section bg-coal">
      <div className="wrap">
        <Reveal className="max-w-[54rem]">
          <h2 className="display h2">Sample Campaign Concepts</h2>
          <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-mist">
            Three examples of how we would approach a brief. These are illustrative ideas, not
            completed client campaigns.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:mt-20 lg:gap-8">
          {campaigns.map((campaign) => (
            <Reveal key={campaign.title}>
              <CampaignCard {...campaign} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
