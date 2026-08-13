import { User, CheckCircle2, Clock, Cpu } from "lucide-react";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";

const promises = [
  {
    icon: User,
    title: "1-on-1 Direct Collaboration",
    description: "No project managers or junior hand-offs. You communicate directly with the designer and developer building your site."
  },
  {
    icon: Clock,
    title: "Focused Capacity",
    description: "I only take on 2 to 3 projects at a time to give your product the relentless focus and quality it deserves."
  },
  {
    icon: Cpu,
    title: "Full-Stack Craftsmanship",
    description: "From custom Figma prototypes to production-ready React and Tailwind code, every detail is crafted by a single pair of hands."
  },
  {
    icon: CheckCircle2,
    title: "Guaranteed Quality",
    description: "Fast loading speeds, pixel-perfect responsiveness, and smooth micro-interactions built into every page."
  }
];

export default function PromiseSection() {
  return (
    <section id="promise" aria-label="My Promise" className="bg-background">
      <div className="w-content-width mx-auto flex flex-col">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="px-3 py-1 text-sm card rounded w-fit text-accent">
            <p>Why Work With Me</p>
          </div>

          <TextAnimation
            text="The Solo Advantage"
            variant="slide-up"
            gradientText={true}
            tag="h2"
            className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-balance"
          />

          <p className="text-lg md:text-xl text-accent max-w-content-width text-balance">
            Skip the agency bloat and overhead. Get elite agency quality delivered faster through direct, dedicated collaboration.
          </p>
        </div>

        <ScrollReveal variant="slide-up">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {promises.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card rounded p-6 flex flex-col gap-4">
                  <div className="flex items-center justify-center size-10 primary-button rounded">
                    <Icon className="size-5 text-primary-cta-text" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-accent leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}