import { useEffect, useState } from "react";
import { contact, whatsappLink } from "@/config/site";
import { cn } from "@/utils/cn";
import { WhatsAppIcon } from "./Brand";

export function FloatingWhatsApp() {
  const [atContact, setAtContact] = useState(false);

  // The contact section has its own WhatsApp buttons, so step aside there
  // rather than sit on top of the form.
  useEffect(() => {
    const section = document.getElementById("contact");
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp, ${contact.phoneDisplay}`}
      className={cn(
        "group fixed right-4 bottom-20 z-30 flex h-14 items-center rounded-2xl bg-emerald px-3.5 text-ink shadow-[0_10px_40px_-10px_rgb(0_212_119/0.7)] transition-[opacity,translate,visibility] duration-300 sm:right-6 sm:bottom-20",
        atContact && "invisible translate-y-4 opacity-0",
      )}
    >
      <WhatsAppIcon className="size-7" />
      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-500 ease-out-soft group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
        <span className="overflow-hidden font-semibold whitespace-nowrap">
          <span className="px-2.5">{contact.phoneDisplay}</span>
        </span>
      </span>
    </a>
  );
}
