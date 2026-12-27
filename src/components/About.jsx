import WhatsAppLink from "./WhatsAppLink";
import { CheckIcon } from "./icons";
import naturOil from "../assets/products/natur-oil-hair-growth-oil.jpeg";

const POINTS = [
  { title: "Verified Authentic", desc: "sourced from trusted suppliers, checked before every sale." },
  { title: "Real Support", desc: "message us anytime with questions about usage or your hair journey." },
  { title: "Discreet Delivery", desc: "your order arrives safely and privately, nationwide." },
  { title: "Wholesale Welcome", desc: "discounted box pricing available for resellers, salons, and bulk buyers." },
];

const STATS = [
  { value: "100%", label: "Genuine Products" },
  { value: "24/7", label: "WhatsApp Support" },
  { value: "Nationwide", label: "Delivery Coverage" },
];

export default function About() {
  return (
    <section id="about" className="py-22.5">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-12 items-center mb-14">
          <div>
            <p className="uppercase tracking-[0.12em] text-[0.78rem] font-semibold text-brand-rose mb-2.5">
              About Us
            </p>
            <h2 className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] text-brand-black mb-3.5">
              Why AfroRoots Hair Products?
            </h2>
            <p className="text-brand-muted mb-5">
              We started AfroRoots Hair Products to make genuine, effective hair
              growth treatments easy to find and trust. Every bottle of
              Kirkland Minoxidil we sell is sourced, checked, and sealed — no
              refills, no fakes.
            </p>
            <ul className="mb-7">
              {POINTS.map((point) => (
                <li
                  key={point.title}
                  className="pl-7 py-2.5 relative text-brand-muted border-b border-black/6"
                >
                  <span className="absolute left-0 top-3 text-brand-rose">
                    <CheckIcon className="w-4 h-4" />
                  </span>
                  <strong className="text-brand-text">{point.title}</strong> — {point.desc}
                </li>
              ))}
            </ul>
            <WhatsAppLink
              product="general inquiry"
              className="inline-flex items-center gap-2 px-6.5 py-3.5 rounded-full font-semibold text-[0.95rem] bg-brand-black text-white hover:bg-brand-rose hover:text-brand-black transition-all hover:-translate-y-0.5"
            >
              Talk to Us
            </WhatsAppLink>
          </div>
          <div className="rounded-[18px] overflow-hidden shadow-lg aspect-[4/5]">
            <img
              src={naturOil}
              alt="AfroRoots Hair Products customer using a hair growth oil"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-black/10 border-y border-black/10 py-7">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center px-2">
              <strong className="block font-serif text-[1.8rem] sm:text-[2.1rem] text-brand-rose">
                {stat.value}
              </strong>
              <span className="text-[0.78rem] sm:text-[0.85rem] text-brand-muted uppercase tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
