// Contact.tsx

import { useState } from "react";
import { toast } from "sonner";

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    // No backend wired yet; show success and reset.
    await new Promise((r) => setTimeout(r, 600));
    toast.success("Thanks — we'll be in touch shortly.");
    (e.target as HTMLFormElement).reset();
    setSending(false);
  };

  return (
    <section id="contact" className="relative bg-surface py-24 md:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Contact</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl text-balance">
              Let's build something valuable.
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground leading-relaxed">
              Tell us a little about what you're working on, we usually
              respond within one business day with next steps or a short
              discovery call.
            </p>

            <div className="mt-10 space-y-5 border-t border-hairline pt-8">
              <ContactRow label="Email" value="fluxiandcsol@gmail.com" href="mailto:fluxiandcsol@gmail.com" />
              <ContactRow label="LinkedIn" value="Fluxian Digital & Creative Solutions" href="#" />
              <ContactRow label="Based in" value="India · Working globally" />
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="lg:col-span-7 rounded-3xl border border-hairline bg-surface-2 p-6 md:p-10"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" required />
              <Field label="Company" name="company" />
              <Field label="Email" name="email" type="email" required />
              <Field label="Phone" name="phone" type="tel" />
            </div>
            <div className="mt-5">
              <label className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Project requirements
              </label>
              <textarea
                name="requirements"
                rows={5}
                required
                placeholder="A few sentences about what you're building, timeline, and where you'd like help."
                className="mt-2 w-full resize-none rounded-xl border border-hairline bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-electric focus:outline-none focus:ring-4 focus:ring-electric/15"
              />
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-xs text-muted-foreground">
                By submitting, you agree to be contacted about your project.
              </p>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-medium text-white shadow-[0_18px_40px_-18px_oklch(0.205_0.04_265_/_0.6)] transition-transform hover:-translate-y-px disabled:opacity-60"
              >
                {sending ? "Sending…" : "Request consultation"}
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {label}{required && <span className="text-electric"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-xl border border-hairline bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-electric focus:outline-none focus:ring-4 focus:ring-electric/15"
      />
    </label>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href?: string }) {
  const Inner = (
    <div className="flex items-center justify-between">
      <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
  return href ? (
    <a href={href} className="block rounded-lg transition-colors hover:bg-secondary/60 -mx-2 px-2 py-2">{Inner}</a>
  ) : (
    <div className="px-2 py-2">{Inner}</div>
  );
}
