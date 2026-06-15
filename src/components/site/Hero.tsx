import { motion } from "motion/react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-background pt-32 md:pt-40">
      {/* soft backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-gradient-to-b from-secondary/60 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--electric)_22%,transparent),transparent_70%)] blur-2xl" />

      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-hairline bg-surface-2 px-3 py-1 text-xs text-muted-foreground"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-accent" />
            </span>
            Accepting our first consulting & development partnerships
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance text-foreground sm:text-5xl md:text-6xl lg:text-[68px]"
          >
            Building digital solutions that drive{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-electric to-cyan-accent bg-clip-text text-transparent">
                real business growth
              </span>
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg"
          >
            From intelligent web applications to data-driven insights, Fluxian
            helps businesses turn ideas into scalable digital products — with
            clarity, care, and modern engineering.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-medium text-white shadow-[0_18px_40px_-18px_oklch(0.205_0.04_265_/_0.6)] transition-transform hover:-translate-y-px"
            >
              Schedule a consultation
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-surface-2 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Explore services
            </a>
          </motion.div>
        </div>

        {/* Dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative mx-auto mt-16 max-w-6xl"
        >
          <DashboardPreview />
        </motion.div>
      </div>

      {/* trust strip */}
      <div className="container-x mt-16 pb-20">
        <div className="rounded-2xl border border-hairline bg-surface-2 px-6 py-5">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              A focused team. Direct collaboration. Modern stack.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-foreground/80">
              <span>Web Apps</span>
              <span className="h-1 w-1 rounded-full bg-hairline-strong" />
              <span>Data Science</span>
              <span className="h-1 w-1 rounded-full bg-hairline-strong" />
              <span>AI / ML</span>
              <span className="h-1 w-1 rounded-full bg-hairline-strong" />
              <span>Cloud</span>
              <span className="h-1 w-1 rounded-full bg-hairline-strong" />
              <span>Automation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardPreview() {
  const bars = [62, 48, 78, 56, 88, 70, 96, 64, 82, 58, 74, 90];
  return (
    <div className="shimmer-border rounded-2xl">
      <div className="rounded-2xl border border-hairline bg-navy text-white shadow-[0_40px_80px_-30px_oklch(0.205_0.04_265_/_0.45)]">
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="hidden items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 font-mono text-[11px] text-white/60 sm:flex">
            app.fluxian.io / analytics
          </div>
          <div className="h-2.5 w-12 rounded-full bg-white/5" />
        </div>

        <div className="grid grid-cols-1 gap-px bg-white/10 md:grid-cols-12">
          {/* sidebar */}
          <aside className="bg-navy p-5 md:col-span-3">
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/45">
              Workspace
            </div>
            <div className="mt-3 space-y-1.5">
              {["Overview", "Pipelines", "Models", "Dashboards", "Reports"].map((i, idx) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                    idx === 0 ? "bg-white/10 text-white" : "text-white/55"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${idx === 0 ? "bg-cyan-accent" : "bg-white/25"}`} />
                  {i}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="text-[11px] text-white/60">Model accuracy</div>
              <div className="mt-1 font-display text-xl font-semibold">94.2%</div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
                <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-electric to-cyan-accent" />
              </div>
            </div>
          </aside>

          {/* main */}
          <main className="bg-navy-deep p-5 md:col-span-9">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-white/45">
                  Last 30 days
                </div>
                <div className="mt-1 font-display text-lg font-semibold">Revenue impact</div>
              </div>
              <div className="flex items-center gap-2">
                {["1D", "7D", "30D", "90D"].map((t, i) => (
                  <span
                    key={t}
                    className={`rounded-md px-2 py-1 text-[11px] ${
                      i === 2 ? "bg-white/10 text-white" : "text-white/45"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { l: "MRR uplift", v: "+18.4%", a: "vs. prior cycle" },
                { l: "Pipeline runs", v: "12,408", a: "auto-recovered 99.6%" },
                { l: "Avg. response", v: "184 ms", a: "p95 across regions" },
              ].map((k) => (
                <div key={k.l} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="text-[11px] text-white/50">{k.l}</div>
                  <div className="mt-1 font-display text-xl font-semibold">{k.v}</div>
                  <div className="mt-0.5 text-[11px] text-white/40">{k.a}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-end justify-between gap-1.5 h-36">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className="relative flex-1 rounded-t-md bg-gradient-to-t from-electric/30 to-cyan-accent/80 animate-bar"
                    style={{ height: `${h}%`, animationDelay: `${i * 90}ms` }}
                  />
                ))}
              </div>
              <div className="mt-3 flex justify-between text-[10px] text-white/40">
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span>
                <span>Fri</span><span>Sat</span><span>Sun</span>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* floating code chip */}
      <div className="pointer-events-none absolute -left-4 -bottom-8 hidden w-[300px] rotate-[-3deg] rounded-xl border border-hairline bg-surface-2 p-3 shadow-2xl md:block">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-destructive/60" />
          <span className="h-2 w-2 rounded-full bg-cyan-accent/60" />
          <span className="h-2 w-2 rounded-full bg-electric/60" />
          <span className="ml-2 font-mono text-[10px] text-muted-foreground">pipeline.py</span>
        </div>
        <pre className="font-mono text-[11px] leading-relaxed text-foreground/80">
{`def forecast(df):
    model = Prophet()
    model.fit(df)
    return model.predict(
      periods=30
    )`}
        </pre>
      </div>

      {/* floating metric */}
      <div className="pointer-events-none absolute -right-2 -top-6 hidden rounded-xl border border-hairline bg-surface-2 px-4 py-3 shadow-xl md:block">
        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Latency</div>
        <div className="mt-0.5 font-display text-lg font-semibold text-foreground">
          184<span className="ml-0.5 text-xs text-muted-foreground">ms</span>
        </div>
      </div>
    </div>
  );
}
