import { motion } from "motion/react";

const steps = [
  { n: "01", t: "Discovery", d: "We start with conversations — understanding your goals, constraints, and the people who will use what we build." },
  { n: "02", t: "Strategy", d: "A clear roadmap with scope, milestones, and the trade-offs that come with each decision." },
  { n: "03", t: "Development", d: "Iterative building with regular demos. You see progress weekly, not at the end." },
  { n: "04", t: "Deployment", d: "Production launch with observability, documentation, and a calm handover to your team." },
  { n: "05", t: "Continuous support", d: "Ongoing improvements, maintenance, and evolution as your product and business grow." },
];

export function Process() {
  return (
    <section id="process" className="relative bg-background py-24 md:py-32">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">How we work</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
            A calm, transparent process from first call to ongoing care.
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-hairline md:left-1/2" />
          <ol className="space-y-10">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45 }}
                className={`relative grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12 ${
                  i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className={`pl-10 md:pl-0 ${i % 2 === 1 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}`}>
                  <div className="inline-flex items-baseline gap-3">
                    <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {s.t}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:ml-auto">
                    {s.d}
                  </p>
                </div>
                <div className="hidden md:block" />
                <span className="absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface-2 md:left-1/2 md:-translate-x-1/2">
                  <span className="h-2 w-2 rounded-full bg-electric" />
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
