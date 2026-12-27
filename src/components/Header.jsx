import { useEffect, useRef, useState } from "react";
import WhatsAppLink from "./WhatsAppLink";
import WhatsAppIcon from "./WhatsAppIcon";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#products", label: "Products" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    function handleOutsideInteraction(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleEscape(e) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleOutsideInteraction);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideInteraction);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <>
      <div className="bg-brand-black text-brand-gold-light text-center text-[0.8rem] tracking-wide py-2 px-4">
        Genuine Kirkland Minoxidil · Ghana-wide Delivery · Order on WhatsApp
      </div>

      <header
        ref={headerRef}
        className="sticky top-0 z-100 bg-brand-cream/92 backdrop-blur-md border-b border-black/5"
      >
        <div className="max-w-[1180px] mx-auto px-6 flex items-center justify-between gap-5 py-3.5">
          <a href="#home" className="font-serif text-2xl font-bold text-brand-black shrink-0">
            Afrodev <span className="text-brand-gold">Hair</span>
          </a>

          <nav
            className={`${
              open ? "flex" : "hidden"
            } md:flex absolute md:static top-full left-0 right-0 md:top-auto bg-brand-cream md:bg-transparent flex-col md:flex-row items-start md:items-center gap-4 md:gap-7 px-6 md:px-0 py-5 md:py-0 shadow-lg md:shadow-none flex-1 md:justify-center`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-medium text-[0.95rem] text-brand-text relative py-1 hover:text-brand-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <WhatsAppLink
            product="general inquiry"
            className="hidden md:inline-flex items-center gap-2 bg-brand-whatsapp hover:bg-brand-whatsapp-dark text-white font-semibold text-[0.88rem] rounded-full px-4.5 py-2.5 transition-colors"
          >
            <WhatsAppIcon />
            Order Now
          </WhatsAppLink>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden flex flex-col gap-1.5 p-1.5"
          >
            <span className="w-6 h-0.5 bg-brand-black rounded"></span>
            <span className="w-6 h-0.5 bg-brand-black rounded"></span>
            <span className="w-6 h-0.5 bg-brand-black rounded"></span>
          </button>
        </div>
      </header>
    </>
  );
}
