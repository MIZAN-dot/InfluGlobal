import { creators, creatorsNote, whatsappLink, whatsappMessages, type Creator } from "@/config/site";
import { InstagramIcon, WhatsAppIcon } from "./Brand";
import { Reveal } from "./Motion";

function CreatorCard({ name, instagram, category, followers, engagement, image, alt }: Creator) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-coal transition-[transform,border-color,box-shadow] duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-emerald/70 hover:shadow-[0_24px_60px_-24px_rgb(0_212_119/0.45)]">
      <div className="relative aspect-[4/4.6] overflow-hidden">
        <img
          src={image}
          alt={alt}
          width={800}
          height={1000}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on Instagram`}
          className="absolute top-4 right-4 grid size-10 place-items-center rounded-xl bg-ink/80 text-emerald transition-colors duration-300 group-hover:bg-emerald group-hover:text-ink">
          <InstagramIcon className="size-5" />
        </a>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-balance">{name}</h3>
        <p className="mt-1 text-sm text-mist">{category}</p>
        <dl className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-5">
          <div>
            <dt className="text-sm text-mist">Followers</dt>
            <dd className="display mt-1 text-2xl whitespace-nowrap">{followers}</dd>
          </div>
          <div>
            <dt className="text-sm text-mist">Engagement rate</dt>
            <dd className="mt-1 font-semibold text-emerald">{engagement}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

export function Creators() {
  return (
    <section id="creators" className="section">
      <div className="wrap">
        <Reveal className="grid gap-8 lg:grid-cols-[1.4fr_auto] lg:items-end">
          <div>
            <h2 className="display h2">Meet Our Creator Network</h2>
            <p className="mt-6 max-w-[40rem] text-lg leading-relaxed text-mist">
              From micro to mega influencers, we connect brands with creators across multiple niches
              in India.
            </p>
          </div>
          <a
            href={whatsappLink(whatsappMessages.creatorList)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <WhatsAppIcon className="size-5" />
            Request Influencer List
          </a>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {creators.map((creator, index) => (
            <li key={creator.id}>
              <Reveal delay={(index % 3) * 90} className="h-full">
                <CreatorCard {...creator} />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[44rem] text-sm leading-relaxed text-mist">{creatorsNote}</p>
      </div>
    </section>
  );
}
