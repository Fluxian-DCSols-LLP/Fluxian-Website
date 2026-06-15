const techs = [
  "Python", "React", "Next.js", "Node.js", "FastAPI", "PostgreSQL",
  "Docker", "AWS", "Azure", "TensorFlow", "Power BI", "TypeScript",
];

export function Tech() {
  // duplicated for marquee
  const row = [...techs, ...techs];
  return (
    <section id="tech" className="relative bg-surface py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Featured technologies</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
              A modern, pragmatic stack.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            We choose technology that's productive today and maintainable
            tomorrow — these are the tools we reach for most often.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {techs.map((t) => (
            <div
              key={t}
              className="group relative flex h-24 items-center justify-center bg-surface-2 transition-colors hover:bg-background"
            >
              <span className="font-display text-sm font-medium tracking-tight text-foreground/80 group-hover:text-foreground">
                {t}
              </span>
              <span className="absolute inset-x-6 bottom-3 h-px scale-x-0 bg-gradient-to-r from-electric to-cyan-accent transition-transform group-hover:scale-x-100" />
            </div>
          ))}
        </div>

        {/* subtle marquee */}
        <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max gap-10 animate-marquee">
            {row.map((t, i) => (
              <span key={i} className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
