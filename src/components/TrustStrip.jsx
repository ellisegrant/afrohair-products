import { ShieldIcon, TruckIcon, ChatIcon, LockIcon } from "./icons";

const ITEMS = [
  { Icon: ShieldIcon, title: "100% Authentic", sub: "Genuine Kirkland stock, never diluted" },
  { Icon: TruckIcon, title: "Nationwide Delivery", sub: "Accra, Kumasi & beyond" },
  { Icon: ChatIcon, title: "Order on WhatsApp", sub: "Quick, simple, no stress" },
  { Icon: LockIcon, title: "Sealed Packaging", sub: "Every bottle checked before shipping" },
];

export default function TrustStrip() {
  return (
    <section className="bg-brand-black py-7.5">
      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ITEMS.map(({ Icon, title, sub }) => (
          <div key={title} className="flex items-center gap-3.5 text-white">
            <span className="w-10 h-10 shrink-0 rounded-full bg-white/8 text-brand-rose-light flex items-center justify-center">
              <Icon className="w-5 h-5" />
            </span>
            <div>
              <strong className="block text-[0.92rem]">{title}</strong>
              <small className="text-white/60 text-[0.78rem]">{sub}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
