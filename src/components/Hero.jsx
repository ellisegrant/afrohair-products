import WhatsAppLink from "./WhatsAppLink";
import { CheckIcon } from "./icons";
import kirklandSolution from "../assets/products/kirkland-minoxidil-solution.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-[70px] pb-[60px] overflow-hidden bg-brand-cream"
      style={{
        backgroundImage:
          "radial-gradient(circle at 85% 10%, rgba(194,24,91,0.12), transparent 45%)",
      }}
    >
      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.12em] text-[0.78rem] font-semibold text-brand-rose mb-3.5">
            Hair Growth, Done Right
          </p>
          <h1 className="font-serif text-[clamp(2.1rem,4vw,3.1rem)] leading-[1.15] text-brand-black mb-5">
            Regrow Your Confidence
            <br />
            with <span className="text-brand-rose">Genuine Kirkland Minoxidil</span>
          </h1>
          <p className="text-brand-muted text-[1.05rem] max-w-[520px] mb-7.5">
            AfroRoots Hair Products brings you 100% authentic, sealed Kirkland
            Signature Minoxidil 5% and trusted hair growth essentials —
            sourced genuine, delivered fast, anywhere in Ghana.
          </p>
          <div className="flex gap-4 flex-wrap mb-7">
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-6.5 py-3.5 rounded-full font-semibold text-[0.95rem] bg-brand-black text-white border-2 border-transparent hover:bg-brand-rose hover:text-brand-black transition-all hover:-translate-y-0.5 shadow-sm"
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
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="w-3.5 h-3.5 text-brand-rose" /> 100% Genuine
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="w-3.5 h-3.5 text-brand-rose" /> Sealed &amp; Unopened
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon className="w-3.5 h-3.5 text-brand-rose" /> Fast Delivery
            </span>
          </div>
        </div>

        <div className="flex justify-center order-first md:order-last">
          <div className="relative w-full max-w-[340px] aspect-3/4 flex items-center justify-center">
            <div className="absolute -inset-5 blur-md bg-[radial-gradient(circle,rgba(194,24,91,0.25),transparent_70%)]" />
            <div className="relative w-full h-full bg-white border border-black/8 rounded-[22px] shadow-xl flex items-center justify-center p-8">
              <img
                src={kirklandSolution}
                alt="Kirkland Signature Minoxidil 5% bottle"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
