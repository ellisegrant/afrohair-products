import WhatsAppLink from "./WhatsAppLink";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-[70px] pb-[60px] overflow-hidden bg-brand-cream"
      style={{
        backgroundImage:
          "radial-gradient(circle at 85% 10%, rgba(201,151,46,0.12), transparent 45%)",
      }}
    >
      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.12em] text-[0.78rem] font-semibold text-brand-gold mb-3.5">
            Hair Growth, Done Right
          </p>
          <h1 className="font-serif text-[clamp(2.1rem,4vw,3.1rem)] leading-[1.15] text-brand-black mb-5">
            Regrow Your Confidence
            <br />
            with <span className="text-brand-gold">Genuine Kirkland Minoxidil</span>
          </h1>
          <p className="text-brand-muted text-[1.05rem] max-w-[520px] mb-7.5">
            Afrodev Hair Products brings you 100% authentic, sealed Kirkland
            Signature Minoxidil 5% and trusted hair growth essentials —
            sourced genuine, delivered fast, anywhere in Ghana.
          </p>
          <div className="flex gap-4 flex-wrap mb-7">
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-6.5 py-3.5 rounded-full font-semibold text-[0.95rem] bg-brand-black text-white border-2 border-transparent hover:bg-brand-gold hover:text-brand-black transition-all hover:-translate-y-0.5 shadow-sm"
            >
              Shop Products
            </a>
            <WhatsAppLink
              product="general inquiry"
              className="inline-flex items-center gap-2 px-6.5 py-3.5 rounded-full font-semibold text-[0.95rem] border-2 border-brand-black text-brand-black hover:bg-brand-black hover:text-white transition-all hover:-translate-y-0.5"
            >
              Chat on WhatsApp
            </WhatsAppLink>
          </div>
          <div className="flex gap-5 flex-wrap text-[0.85rem] text-brand-muted font-medium">
            <span>✔ 100% Genuine</span>
            <span>✔ Sealed &amp; Unopened</span>
            <span>✔ Fast Delivery</span>
          </div>
        </div>

        <div className="flex justify-center order-first md:order-last" aria-hidden="true">
          <div className="relative w-full max-w-[340px] aspect-3/4 flex items-center justify-center">
            <div className="absolute -inset-5 blur-md bg-[radial-gradient(circle,rgba(201,151,46,0.25),transparent_70%)]" />
            <div className="relative w-[210px] h-full mx-auto flex flex-col items-center justify-end">
              <div className="w-[70px] h-[34px] bg-gradient-to-b from-brand-charcoal to-brand-black rounded-t-lg rounded-b-sm -mb-1 z-10 shadow-md" />
              <div className="w-full flex-1 bg-gradient-to-br from-white to-[#f3ede1] border border-black/8 rounded-t-[10px] rounded-b-[22px] shadow-xl flex flex-col items-center justify-center text-center p-6 gap-0.5">
                <p className="font-bold tracking-[0.15em] text-[0.95rem] text-brand-black m-0">
                  KIRKLAND
                </p>
                <p className="text-[0.65rem] tracking-[0.2em] text-brand-muted mb-2.5">
                  SIGNATURE
                </p>
                <div className="w-[50px] h-0.5 bg-brand-gold my-1.5" />
                <p className="font-serif text-[1.4rem] text-brand-black m-0">Minoxidil</p>
                <p className="text-[2.2rem] font-bold text-brand-gold m-0 leading-none">5%</p>
                <p className="text-[0.7rem] text-brand-muted mt-2.5">Hair Regrowth Treatment</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
