import { ExternalLink } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

const projects = [
  {
    title: "Apex Finance Platform",
    category: "Fintech Web App & Branding",
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    description: "A sleek dashboard and marketing site designed and built for a modern fintech platform."
  },
  {
    title: "Aura Creative Studio",
    category: "Portfolio & Design System",
    imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    description: "Minimalist portfolio showcase featuring dark mode, custom cursor physics, and micro-interactions."
  },
  {
    title: "Lumina AI SaaS",
    category: "SaaS Landing & Product UI",
    imageSrc: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    description: "High-converting SaaS landing page with real-time product preview components."
  }
];

export default function WorkSection() {
  return (
    <section id="work" aria-label="Selected Work" className="bg-background">
      <div className="w-content-width mx-auto flex flex-col">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="px-3 py-1 text-sm card rounded w-fit text-accent">
            <p>Featured Work</p>
          </div>

          <TextAnimation
            text="Selected Projects"
            variant="slide-up"
            gradientText={true}
            tag="h2"
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-balance"
          />

          <p className="text-lg md:text-xl text-accent max-w-content-width text-balance">
            A showcase of recent web applications, marketing sites, and digital products crafted for ambitious brands.
          </p>
        </div>

        <ScrollReveal variant="slide-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.title} className="card rounded overflow-hidden flex flex-col">
                <div className="relative h-52 w-full overflow-hidden">
                  <ImageOrVideo imageSrc={project.imageSrc} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-grow">
                  <span className="text-xs text-accent uppercase tracking-wider">{project.category}</span>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                    <ExternalLink className="size-4 text-accent" />
                  </div>
                  <p className="text-sm text-accent leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}