import { motion } from "motion/react";

const services = [
  {
    title: "Web Development",
    desc: "Modern websites, web applications, portals, and internal tools — built with attention to performance, accessibility, and design.",
    points: ["Next.js & React", "Design systems", "CMS & portals"],
    icon: (
      <path d="M3 5h18v12H3zM3 9h18M7 13h6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Data Science & Analytics",
    desc: "Turn scattered data into clear decisions with BI dashboards, predictive analytics, and reporting that teams actually use.",
    points: ["BI dashboards", "Predictive models", "Reporting"],
    icon: (
      <path d="M4 19V5m0 14h16M8 15v-4m4 4V8m4 7v-2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "AI & Machine Learning",
    desc: "Practical AI features — recommendation, classification, document understanding, and intelligent automation built into your product.",
    points: ["LLM integrations", "Custom models", "MLOps"],
    icon: (
      <path d="M12 4v2m0 12v2M4 12H2m20 0h-2M6 6l1.5 1.5M16.5 16.5L18 18M6 18l1.5-1.5M16.5 7.5L18 6M12 8a4 4 0 100 8 4 4 0 000-8z" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Business Automation",
    desc: "Workflow automation and productivity systems that remove manual work and free your team to focus on higher-value problems.",
    points: ["Workflow design", "Integrations", "Internal tools"],
    icon: (
      <path d="M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.8 2.8M15.2 15.2L18 18M6 18l2.8-2.8M15.2 8.8L18 6" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Cloud Solutions",
    desc: "Scalable, secure cloud applications built for cost-efficiency — from API services to data infrastructure on AWS and Azure.",
    points: ["Serverless APIs", "Data platforms", "DevOps"],
    icon: (
      <path d="M7 18a4 4 0 010-8 5 5 0 019.6-1.5A4 4 0 0117 18H7z" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: "Technical Consulting",
    desc: "Strategy, architecture review, and implementation guidance for teams choosing the right tools and shipping the right product.",
    points: ["Architecture", "Tech strategy", "Team enablement"],
    icon: (
      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="relative bg-background py-24 md:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Services</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
              Everything you need to ship modern digital products.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            We work across the stack — from the first prototype to long-term
            product engineering — adapting to your stage and team.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.05 }}
              className="group relative bg-surface-2 p-7 transition-colors hover:bg-secondary/60"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white transition-transform group-hover:-rotate-3">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
                    {s.icon}
                  </svg>
                </span>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {s.title}
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-hairline bg-background px-2.5 py-1 text-xs text-foreground/80"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
