// Footer.tsx

export function Footer() {
  return (
    <footer className="relative bg-navy text-white">
      <div className="container-x py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                <span className="absolute inset-0.5 rounded-md bg-gradient-to-br from-electric to-cyan-accent" />
                <span className="relative font-display font-bold text-[13px] text-white">F</span>
              </span>
              <span className="font-display text-base font-semibold tracking-tight">Fluxian</span>
            </div>
            <p className="mt-5 max-w-sm text-sm text-white/55 leading-relaxed">
              Fluxian Digital and Creative Solutions LLP — digital solutions,
              data science, web development, and AI consulting for ambitious
              teams.
            </p>
            <p className="mt-5 text-xs text-white/40">
              Currently accepting our first consulting and development partnerships.
            </p>
          </div>

          <FooterCol title="Company" links={[
            { l: "About", h: "#about" },
            { l: "Services", h: "#services" },
            { l: "Process", h: "#process" },
            { l: "Contact", h: "#contact" },
          ]} />

          <FooterCol title="Expertise" links={[
            { l: "Web Development", h: "#services" },
            { l: "Data Science", h: "#services" },
            { l: "AI & ML", h: "#services" },
            { l: "Cloud Solutions", h: "#services" },
          ]} />

          <FooterCol title="Connect" links={[
            { l: "Email", h: "mailto:hello@fluxian.in" },
            { l: "LinkedIn", h: "#" },
            { l: "Book a call", h: "#contact" },
          ]} />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} Fluxian Digital and Creative Solutions LLP. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Digital Solutions · Data Science · Web Development · AI Consulting
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { l: string; h: string }[] }) {
  return (
    <div className="md:col-span-2 lg:col-span-2 md:col-start-auto">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
        {title}
      </div>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.l}>
            <a href={l.h} className="text-sm text-white/75 transition-colors hover:text-white">
              {l.l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
