import type { ReactNode } from "react";
import { Mail } from "lucide-react";
import { agency, contact, navigation, services, whatsappLink } from "@/config/site";
import { InstagramIcon, LinkedInIcon, Logo } from "./Brand";

const linkClass = "inline-block py-1.5 text-mist transition-colors hover:text-emerald";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-4">{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1.2fr_1fr] lg:py-20">
        <div>
          <Logo className="text-2xl" />
          <p className="mt-5 max-w-[22rem] leading-relaxed text-mist">{agency.summary}</p>
          <p className="mt-5 font-medium">Founder – {contact.founder}</p>
          
          <div className="mt-6 flex items-center gap-3">
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                aria-label={`Email ${contact.email}`}
                title={`Email ${contact.email}`}
                className="grid size-11 place-items-center rounded-xl border border-line bg-coal text-mist transition-all duration-300 hover:border-emerald hover:bg-emerald/10 hover:text-emerald hover:shadow-[0_0_20px_-3px_rgb(0_212_119/0.35)] active:scale-95"
              >
                <Mail className="size-5" />
              </a>
            )}
            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect on LinkedIn"
                title="Connect on LinkedIn"
                className="grid size-11 place-items-center rounded-xl border border-line bg-coal text-mist transition-all duration-300 hover:border-emerald hover:bg-emerald/10 hover:text-emerald hover:shadow-[0_0_20px_-3px_rgb(0_212_119/0.35)] active:scale-95"
              >
                <LinkedInIcon className="size-5" />
              </a>
            )}
            {contact.instagram && (
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow InfluGlobal on Instagram"
                title="Follow InfluGlobal on Instagram"
                className="grid size-11 place-items-center rounded-xl border border-line bg-coal text-mist transition-all duration-300 hover:border-emerald hover:bg-emerald/10 hover:text-emerald hover:shadow-[0_0_20px_-3px_rgb(0_212_119/0.35)] active:scale-95"
              >
                <InstagramIcon className="size-5" />
              </a>
            )}
          </div>
        </div>
        <Column title="Explore">
          {navigation.map(({ label, id }) => (
            <li key={id}>
              <a href={`#${id}`} className={linkClass}>
                {label}
              </a>
            </li>
          ))}
        </Column>
        <Column title="Services">
          {services.map(({ title }) => (
            <li key={title}>
              <a href="#services" className={linkClass}>
                {title}
              </a>
            </li>
          ))}
        </Column>
        <Column title="Get in touch">
          {contact.email && (
            <li>
              <a href={`mailto:${contact.email}`} className={linkClass}>
                Email: {contact.email}
              </a>
            </li>
          )}
          <li>
            <a href={contact.phoneHref} className={linkClass}>
              Phone: {contact.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
              WhatsApp: {contact.phoneDisplay}
            </a>
          </li>
          {contact.linkedin && (
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Connect on LinkedIn
              </a>
            </li>
          )}
          {contact.instagram && (
            <li>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Follow us on Instagram
              </a>
            </li>
          )}
        </Column>
      </div>
      <div className="wrap pb-24 sm:pb-10">
        <p className="border-t border-line pt-7 text-sm text-mist">
          © {new Date().getFullYear()} InfluGlobal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
