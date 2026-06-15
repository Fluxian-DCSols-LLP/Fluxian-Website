import { motion } from "motion/react";

const values = [
  { t: "Innovation", d: "We pick the right modern tools — not the trendiest — to solve the actual problem." },
  { t: "Reliability", d: "Calm delivery, clean handovers, and code your team can keep building on." },
  { t: "Transparency", d: "Honest scope, honest timelines, honest trade-offs. Always." },
  { t: "Long-term", d: "We aim to be a partner that grows with you, not a one-off vendor." },
];

export function About() {
  return (
    <section id="about" className="relative bg-surface py-24 md:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">About Fluxian</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
              A new-age technology partner.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Fluxian Digital and Creative Solutions LLP was founded with a
              simple mission: help businesses leverage technology without
              unnecessary complexity.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We combine technical expertise, creativity, and problem-solving
              to deliver practical digital solutions that create measurable
              impact for the teams we work with.
            </p>

            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-hairline bg-surface-2 px-4 py-3">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
              </span>
              <span className="text-sm text-foreground/80">
                Now accepting our first consulting & development partnerships.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
              {values.map((v, i) => (
                <motion.div
                  key={v.t}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className="bg-surface-2 p-7"
                >
                  <div className="font-mono text-[11px] text-muted-foreground">
                    0{i + 1}
                  </div>
                  <div className="mt-3 font-display text-xl font-semibold text-foreground">
                    {v.t}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.d}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
