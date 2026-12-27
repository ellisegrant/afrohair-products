// TODO: swap these for real customer reviews as you collect them.
const TESTIMONIALS = [
  {
    name: "Adwoa K.",
    location: "Accra",
    quote:
      "I was skeptical about buying Minoxidil online, but the bottle was sealed and exactly as described. Three months in and my edges are filling back in.",
    rating: 5,
  },
  {
    name: "Kwabena O.",
    location: "Kumasi",
    quote:
      "Ordering on WhatsApp was so easy — no stress, no card details needed. Delivery came in two days and everything was properly packaged.",
    rating: 5,
  },
  {
    name: "Efua A.",
    location: "Tema",
    quote:
      "Genuinely the real Kirkland product, not a diluted knockoff like what I got from a different seller before. Will keep buying from AfroRoots.",
    rating: 5,
  },
];

function Stars({ count }) {
  return (
    <div className="text-brand-rose text-sm mb-3" aria-label={`${count} out of 5 stars`}>
      {"★".repeat(count)}
      {"☆".repeat(5 - count)}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-22.5">
      <div className="max-w-[1180px] mx-auto px-6">
        <p className="text-center uppercase tracking-[0.12em] text-[0.78rem] font-semibold text-brand-rose mb-2.5">
          Customer Stories
        </p>
        <h2 className="text-center font-serif text-[clamp(1.8rem,3vw,2.4rem)] text-brand-black mb-10">
          What Our Customers Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="bg-white rounded-[14px] border border-black/6 shadow-md p-7 flex flex-col"
            >
              <Stars count={t.rating} />
              <blockquote className="text-brand-text text-[0.95rem] leading-relaxed flex-1 m-0 before:content-['\201C'] after:content-['\201D']">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-black/6">
                <strong className="block text-brand-black text-[0.95rem]">{t.name}</strong>
                <span className="text-brand-muted text-[0.82rem]">{t.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
