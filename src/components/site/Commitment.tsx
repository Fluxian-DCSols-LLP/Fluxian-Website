export function Commitment() {
  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-32">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-hairline bg-navy p-10 text-white md:p-16">
          <div className="absolute inset-0 grid-bg radial-fade opacity-40" />
          <div className="absolute right-0 top-0 h-72 w-72 -translate-y-1/3 translate-x-1/3 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--cyan-accent)_35%,transparent),transparent)] blur-3xl" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow-dark">Our commitment</span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl text-balance">
                Growing together with our clients.
              </h2>
              <p className="mt-6 max-w-xl text-white/65 leading-relaxed">
                As a growing company, we focus on building meaningful client
                relationships and delivering work that creates lasting value.
                Every project receives direct attention, transparent
                communication, and a real commitment to quality.
              </p>
              <p className="mt-4 max-w-xl text-white/65 leading-relaxed">
                We're currently accepting our first consulting and development
                partnerships — and the teams we work with now will help shape
                how we work for years to come.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-navy transition-transform hover:-translate-y-px">
                  Start a conversation
                  <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href="#services" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white hover:bg-white/5">
                  See services
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { t: "Direct attention", d: "Senior people on every project." },
                  { t: "Honest scope", d: "Clear trade-offs, no surprises." },
                  { t: "Real ownership", d: "We treat your product like ours." },
                  { t: "Long-term care", d: "We stay around after launch." },
                ].map((b) => (
                  <div key={b.t} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="font-display text-base font-semibold text-white">{b.t}</div>
                    <p className="mt-2 text-sm text-white/55 leading-relaxed">{b.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
