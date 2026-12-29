import { Mail, Phone } from "lucide-react";
import { contact, whatsappLink } from "@/config/site";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./Brand";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./Motion";

export function Contact() {
  const details = [
    { term: "Founder", text: contact.founder },
    { term: "Email", text: contact.email, href: `mailto:${contact.email}` },
    { term: "Phone", text: contact.phoneDisplay, href: contact.phoneHref },
    { term: "WhatsApp", text: contact.phoneDisplay, href: whatsappLink(), external: true },
    ...(contact.linkedin
      ? [{ term: "LinkedIn", text: "Connect on LinkedIn", href: contact.linkedin, external: true }]
      : []),
    ...(contact.instagram
      ? [{ term: "Instagram", text: "Follow us on Instagram", href: contact.instagram, external: true }]
      : []),
  ];

  return (
    <section id="contact" className="section bg-coal">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal>
          <h2 className="display h2">Let's Build Something Influential.</h2>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-mist">
            Tell us about your brand and what you want the campaign to do. You'll be talking to our
            founder directly.
          </p>
          <dl className="mt-10 border-t border-line">
            {details.map(({ term, text, href, external }) => (
              <div
                key={term}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4"
              >
                <dt className="text-mist">{term}</dt>
                <dd className="text-lg font-semibold sm:text-xl">
                  {href ? (
                    <a
                      href={href}
                      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                      className="py-2 transition-colors hover:text-emerald"
                    >
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppIcon className="size-5" />
              Chat on WhatsApp
            </a>
            <a href={contact.phoneHref} className="btn btn-outline">
              <Phone className="size-5 text-emerald" aria-hidden="true" />
              Call Us
            </a>
            <a href={`mailto:${contact.email}`} className="btn btn-outline">
              <Mail className="size-5 text-emerald" aria-hidden="true" />
              Email Us
            </a>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline group justify-center sm:justify-start px-4 text-mist hover:text-white"
              >
                <LinkedInIcon className="size-5 text-emerald transition-transform duration-300 group-hover:scale-110" />
                <span>Connect on LinkedIn</span>
              </a>
            )}
            {contact.instagram && (
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline group justify-center sm:justify-start px-4 text-mist hover:text-white"
              >
                <InstagramIcon className="size-5 text-emerald transition-transform duration-300 group-hover:scale-110" />
                <span>Follow us on Instagram</span>
              </a>
            )}
          </div>
        </Reveal>
        <Reveal className="rounded-3xl border border-line bg-[#0d110e] p-6 sm:p-9 lg:p-11">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
