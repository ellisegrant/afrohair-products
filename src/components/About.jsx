import WhatsAppLink from "./WhatsAppLink";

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
      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.12em] text-[0.78rem] font-semibold text-brand-rose mb-2.5">
            About Us
          </p>
          <h2 className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] text-brand-black mb-3.5">
            Why Afrodev Hair Products?
          </h2>
          <p className="text-brand-muted mb-5">
            We started Afrodev Hair Products to make genuine, effective hair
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
                <span className="absolute left-0 top-2.5 text-brand-rose font-bold">✔</span>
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
        <div className="flex flex-col gap-4.5">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-brand-black text-white rounded-[14px] p-6.5 text-center">
              <strong className="block font-serif text-[1.8rem] text-brand-rose-light">
                {stat.value}
              </strong>
              <span className="text-[0.85rem] text-white/75">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
