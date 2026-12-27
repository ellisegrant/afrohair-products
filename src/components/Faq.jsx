import { useState } from "react";

const FAQS = [
  {
    q: "Is this Kirkland Minoxidil genuine?",
    a: "Yes. All our Minoxidil is sourced as genuine, sealed Kirkland Signature product. We never resell opened or repackaged bottles.",
  },
  {
    q: "How long before I see results?",
    a: "Most people start noticing reduced shedding within 4–8 weeks, with visible regrowth often appearing around 3–4 months of consistent, daily use.",
  },
  {
    q: "How do I place an order?",
    a: 'Click "Order Now" on any product. It opens WhatsApp with a pre-filled message — just confirm and send, and we\'ll take it from there.',
  },
  {
    q: "Do you deliver nationwide?",
    a: "Yes, we deliver across Ghana. Delivery times and fees depend on your location and are confirmed on WhatsApp before you pay.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Mobile Money and cash on delivery in select areas. Full payment details are shared when you message us on WhatsApp.",
  },
];

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="bg-brand-cream-dark py-22.5">
      <div className="max-w-[1180px] mx-auto px-6">
        <p className="text-center uppercase tracking-[0.12em] text-[0.78rem] font-semibold text-brand-gold mb-2.5">
          Good to Know
        </p>
        <h2 className="text-center font-serif text-[clamp(1.8rem,3vw,2.4rem)] text-brand-black mb-10">
          Frequently Asked Questions
        </h2>

        <div className="max-w-[760px] mx-auto">
          {FAQS.map((item, i) => {
            const active = activeIndex === i;
            return (
              <div key={item.q} className="bg-white rounded-[10px] mb-3.5 shadow-md overflow-hidden">
                <button
                  onClick={() => setActiveIndex(active ? null : i)}
                  className="w-full text-left bg-none border-none px-5.5 py-4.5 font-semibold cursor-pointer flex justify-between items-center text-brand-text"
                >
                  {item.q}
                  <span
                    className={`text-brand-gold text-[1.3rem] transition-transform ${
                      active ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`px-5.5 overflow-hidden transition-all duration-250 ${
                    active ? "max-h-50 pb-4.5" : "max-h-0"
                  }`}
                >
                  <p className="text-brand-muted text-[0.92rem] m-0">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
