import { useEffect, useRef, useState } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { contact, navigation, whatsappLink } from "@/config/site";
import { cn } from "@/utils/cn";
import { Logo, WhatsAppIcon } from "./Brand";

/** Tracks which section currently sits across the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-lg">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.95rem]">
            {navigation.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "py-2 whitespace-nowrap transition-colors hover:text-white",
                    active === id
                      ? "text-white underline decoration-emerald decoration-2 underline-offset-8"
                      : "text-mist",
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn btn-primary hidden min-h-11 px-5 py-2 sm:inline-flex">
            Let's Talk
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 grid size-11 place-items-center rounded-lg lg:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ink lg:hidden"
        >
          <div className="wrap flex min-h-full flex-col justify-between gap-8 py-6">
            <nav aria-label="Mobile">
              <ul>
                {navigation.map(({ label, id }) => (
                  <li key={id} className="border-b border-line">
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className="display block py-4 text-2xl hover:text-emerald"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-3">
              <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary">
                Let's Talk
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <WhatsAppIcon className="size-5 text-emerald" />
                Chat on WhatsApp
              </a>
              <a href={contact.phoneHref} className="btn btn-outline">
                <Phone className="size-5 text-emerald" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="btn btn-outline">
                  <Mail className="size-5 text-emerald" aria-hidden="true" />
                  {contact.email}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
