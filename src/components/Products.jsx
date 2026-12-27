import { PRODUCTS } from "../data/products";
import WhatsAppLink from "./WhatsAppLink";

export default function Products() {
  return (
    <section id="products" className="py-22.5">
      <div className="max-w-[1180px] mx-auto px-6">
        <p className="text-center uppercase tracking-[0.12em] text-[0.78rem] font-semibold text-brand-gold mb-2.5">
          Our Products
        </p>
        <h2 className="text-center font-serif text-[clamp(1.8rem,3vw,2.4rem)] text-brand-black mb-3.5">
          Hair Growth Essentials
        </h2>
        <p className="text-center text-brand-muted max-w-[560px] mx-auto mb-10">
          Prices are placeholders — update them in{" "}
          <code className="bg-brand-cream-dark px-1.5 py-0.5 rounded text-[0.85em]">
            src/data/products.js
          </code>{" "}
          to match your real pricing.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {PRODUCTS.map((p) => (
            <div
              key={p.name}
              className="bg-white rounded-[14px] border border-black/6 shadow-md overflow-hidden flex flex-col transition-all hover:-translate-y-1.5 hover:shadow-xl"
            >
              <div className="h-[220px] flex items-center justify-center bg-white relative overflow-hidden">
                <span className="absolute top-3 left-3 z-10 bg-brand-gold text-brand-black text-[0.7rem] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full">
                  {p.badge}
                </span>
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-4"
                />
              </div>
              <div className="px-5.5 pt-5 pb-6 flex flex-col flex-1">
                <h3 className="font-serif text-[1.2rem] text-brand-black mb-1.5">{p.name}</h3>
                <p className="text-brand-muted text-[0.9rem] mb-4 flex-1">{p.desc}</p>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-bold text-[1.1rem] text-brand-black">
                    {p.price}
                    <small className="block font-normal text-[0.72rem] text-brand-muted">
                      {p.note}
                    </small>
                  </span>
                  <WhatsAppLink
                    product={p.name}
                    className="inline-flex items-center gap-2 bg-brand-whatsapp hover:bg-brand-whatsapp-dark text-white font-semibold text-[0.88rem] rounded-full px-4.5 py-2.5 transition-colors"
                  >
                    Order Now
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
