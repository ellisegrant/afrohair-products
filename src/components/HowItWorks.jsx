const STEPS = [
  {
    num: 1,
    title: "Choose Your Product",
    desc: "Browse our Kirkland Minoxidil kits and hair growth essentials above, and pick what suits your hair goals.",
  },
  {
    num: 2,
    title: "Message Us on WhatsApp",
    desc: 'Tap "Order Now" on any product — it opens WhatsApp with your order pre-filled. Just hit send.',
  },
  {
    num: 3,
    title: "Confirm & Get Delivery",
    desc: "We confirm your order and delivery details, then ship it straight to your doorstep.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-brand-cream-dark py-22.5">
      <div className="max-w-[1180px] mx-auto px-6">
        <p className="text-center uppercase tracking-[0.12em] text-[0.78rem] font-semibold text-brand-gold mb-2.5">
          Simple Process
        </p>
        <h2 className="text-center font-serif text-[clamp(1.8rem,3vw,2.4rem)] text-brand-black mb-10">
          How to Order
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {STEPS.map((step) => (
            <div key={step.num} className="bg-white rounded-[14px] p-8 text-center shadow-md">
              <div className="w-11 h-11 rounded-full bg-brand-black text-brand-gold-light flex items-center justify-center font-bold mx-auto mb-4">
                {step.num}
              </div>
              <h3 className="text-[1.1rem] text-brand-black mb-2.5">{step.title}</h3>
              <p className="text-brand-muted text-[0.9rem]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
