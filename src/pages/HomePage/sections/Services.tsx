import { Layout, Code2, Sparkles, BarChart3 } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";

const services = [
  {
    icon: Layout,
    title: "UI/UX & Web Design",
    description: "Custom, conversion-focused interface designs tailored to your brand identity and user needs."
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "Clean, performant React & Tailwind applications engineered for speed, SEO, and maintainability."
  },
  {
    icon: Sparkles,
    title: "Branding & Motion",
    description: "Memorable visual identities, fluid micro-animations, and interactive digital experiences."
  },
  {
    icon: BarChart3,
    title: "SEO & Performance",
    description: "Lightning-fast page load times, accessible structure, and search engine optimization built-in."
  }
];

export default function ServicesSection() {
  return (
    <section id="services" aria-label="Services" className="bg-background">
      <div className="w-content-width mx-auto flex flex-col">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="px-3 py-1 text-sm card rounded w-fit text-accent">
            <p>Capabilities</p>
          </div>

          <TextAnimation
            text="End-to-End Digital Craft"
            variant="slide-up"
            gradientText={true}
            tag="h2"
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-balance"
          />

          <p className="text-lg md:text-xl text-accent max-w-content-width text-balance">
            Everything you need to launch a world-class website—handled personally from initial concept to deployment.
          </p>
        </div>

        <ScrollReveal variant="slide-up">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="card rounded p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-center size-10 primary-button rounded">
                    <Icon className="size-5 text-primary-cta-text" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                  <p className="text-sm text-accent leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}