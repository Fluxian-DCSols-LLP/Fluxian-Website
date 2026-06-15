const features = [
  {
    k: "Practical",
    t: "Solutions, not slides",
    d: "We focus on shipping useful software. No bloated decks, no theater.",
  },
  {
    k: "Direct",
    t: "Fast communication",
    d: "Work directly with the people building your product. No layers in between.",
  },
  {
    k: "Flexible",
    t: "Engagement that fits",
    d: "Fixed scope, retainer, or embedded — we adapt to where you are.",
  },
  {
    k: "Modern",
    t: "Right-sized tech stack",
    d: "We choose tools that are proven, productive, and easy to maintain.",
  },
];

export function Why() {
  return (
    <section className="relative overflow-hidden bg-navy text-white py-24 md:py-32">
      <div className="absolute inset-0 grid-bg radial-fade opacity-50" />
      <div className="absolute -left-40 top-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--electric)_40%,transparent),transparent)] blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--cyan-accent)_30%,transparent),transparent)] blur-3xl" />

      <div className="container-x relative">
        <div className="max-w-2xl">
          <span className="eyebrow-dark">Why Fluxian</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl text-balance">
            A focused team built for the way modern products are made.
          </h2>
          <p className="mt-5 max-w-xl text-white/65">
            We keep teams small, scopes honest, and outcomes the only thing
            that matters. Here's what you can expect when you work with us.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.t} className="bg-navy p-7 transition-colors hover:bg-navy-deep">
              <div className="font-mono text-[11px] uppercase tracking-widest text-cyan-accent">
                {f.k}
              </div>
              <div className="mt-4 font-display text-xl font-semibold leading-snug">
                {f.t}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
