import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { About } from "@/components/site/About";
import { Why } from "@/components/site/Why";
import { Process } from "@/components/site/Process";
import { Tech } from "@/components/site/Tech";
import { Commitment } from "@/components/site/Commitment";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fluxian — Digital Solutions, Data & AI Consulting" },
      {
        name: "description",
        content:
          "Fluxian Digital and Creative Solutions LLP builds web apps, data products, and AI solutions that help startups and businesses grow.",
      },
      { property: "og:title", content: "Fluxian — Digital Solutions, Data & AI Consulting" },
      {
        property: "og:description",
        content:
          "Custom web development, data science, AI/ML, and cloud solutions — built by a focused, modern team.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      <Nav />
      <Hero />
      <Services />
      <About />
      <Why />
      <Process />
      <Tech />
      <Commitment />
      <Contact />
      <Footer />
      <Toaster position="bottom-right" />
    </main>
  );
}
