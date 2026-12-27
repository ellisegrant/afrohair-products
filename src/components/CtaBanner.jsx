import WhatsAppLink from "./WhatsAppLink";

export default function CtaBanner() {
  return (
    <section className="bg-gradient-to-br from-brand-black to-brand-charcoal py-17.5 text-center">
      <div className="max-w-[1180px] mx-auto px-6">
        <h2 className="font-serif text-white text-[clamp(1.6rem,3vw,2.2rem)] mb-3">
          Ready to Start Your Hair Growth Journey?
        </h2>
        <p className="text-white/70 mb-7">
          Message us now and get your genuine Kirkland Minoxidil delivered to your door.
        </p>
        <WhatsAppLink
          product="general inquiry"
          className="inline-flex items-center gap-2 px-6.5 py-3.5 rounded-full font-semibold text-[0.95rem] bg-white text-brand-black hover:bg-brand-gold-light transition-all hover:-translate-y-0.5"
        >
          Order on WhatsApp
        </WhatsAppLink>
      </div>
    </section>
  );
}
