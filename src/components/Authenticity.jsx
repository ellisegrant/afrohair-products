import { CheckIcon } from "./icons";

const CHECKS = [
  {
    title: "Factory-Sealed Cap",
    desc: "Every bottle arrives with its original tamper-evident seal intact — never reopened or refilled.",
  },
  {
    title: "Batch Code Printed",
    desc: "Genuine bottles carry a printed lot/batch code on the base, matching Kirkland's manufacturer records.",
  },
  {
    title: "Verified Supplier Chain",
    desc: "We buy only from vetted, traceable sources — never grey-market resellers or repackagers.",
  },
];

export default function Authenticity() {
  return (
    <section className="bg-brand-black py-20">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="max-w-[640px] mx-auto text-center mb-12">
          <p className="uppercase tracking-[0.12em] text-[0.78rem] font-semibold text-brand-rose-light mb-2.5">
            No Fakes, Ever
          </p>
          <h2 className="font-serif text-[clamp(1.8rem,3vw,2.4rem)] text-white mb-4">
            How We Guarantee Authenticity
          </h2>
          <p className="text-white/65">
            Counterfeit and diluted Minoxidil is a real problem in the
            market. Here's exactly how we make sure every bottle you get
            from AfroRoots is the real thing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {CHECKS.map((item, i) => (
            <div key={item.title} className="bg-white/5 border border-white/10 rounded-[14px] p-7">
              <div className="w-9 h-9 rounded-full bg-brand-rose text-white flex items-center justify-center mb-4">
                <CheckIcon className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-white text-[1.05rem] mb-2">{item.title}</h3>
              <p className="text-white/60 text-[0.88rem]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
