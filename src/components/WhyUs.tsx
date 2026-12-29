import { Check } from "lucide-react";
import { reasons } from "@/config/site";
import { Reveal } from "./Motion";

export function WhyUs() {
  return (
    <section id="why" className="section">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="display h2">
            More Than Connections. <span className="block text-emerald">We Build Growth.</span>
          </h2>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-mist">
            Five things you can expect from us on every campaign.
          </p>
        </Reveal>
        <ul className="border-t border-line">
          {reasons.map(({ title, text }) => (
            <li key={title} className="border-b border-line">
              <Reveal className="group grid grid-cols-[auto_1fr] gap-5 py-8 sm:gap-7 lg:py-10">
                <Check
                  aria-hidden="true"
                  className="mt-1 size-6 text-emerald transition-transform duration-300 group-hover:scale-125"
                />
                <div>
                  <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
                  <p className="mt-2.5 max-w-[34rem] text-lg leading-relaxed text-mist">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
