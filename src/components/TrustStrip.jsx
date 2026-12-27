const ITEMS = [
  { icon: "🛡️", title: "100% Authentic", sub: "Genuine Kirkland stock, never diluted" },
  { icon: "🚚", title: "Nationwide Delivery", sub: "Accra, Kumasi & beyond" },
  { icon: "💬", title: "Order on WhatsApp", sub: "Quick, simple, no stress" },
  { icon: "🔒", title: "Sealed Packaging", sub: "Every bottle checked before shipping" },
];

export default function TrustStrip() {
  return (
    <section className="bg-brand-black py-7.5">
      <div className="max-w-[1180px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ITEMS.map((item) => (
          <div key={item.title} className="flex items-center gap-3 text-white">
            <span className="text-2xl">{item.icon}</span>
            <div>
              <strong className="block text-[0.92rem]">{item.title}</strong>
              <small className="text-white/60 text-[0.78rem]">{item.sub}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
