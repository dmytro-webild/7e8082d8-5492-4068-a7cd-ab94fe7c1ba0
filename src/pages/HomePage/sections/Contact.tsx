import { Mail, Phone } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
"import { Mail, Phone } from 'lucide-react';"
"import ScrollReveal from '@/components/ui/ScrollReveal';"
"import TextAnimation from '@/components/ui/TextAnimation';"

export default function ContactSection() {
  return (
    <div data-webild-section="contact" id="contact">
      <section aria-label="Contact section" className="py-20 bg-background">
        <div className="w-content-width mx-auto">
          <ScrollReveal variant="slide-up" className="flex items-center justify-center py-20 card rounded">
            <div className="flex flex-col items-center w-full md:w-2/3 lg:w-1/2 gap-6 px-5 text-center">
              <div className="px-3 py-1 text-sm card rounded w-fit text-accent">
                <p>Get in Touch</p>
              </div>

              <TextAnimation
                text="Ready to Transform Your Digital Presence?"
                variant="fade-blur"
                gradientText={true}
                tag="h2"
                className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-balance text-foreground"
              />

              <p className="text-lg md:text-xl text-accent leading-relaxed text-balance">
                Let's build something extraordinary together. Reach out directly via email or give me a call to discuss your next project.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2 w-full sm:w-auto">
                <a
                  href="mailto:contact@gastineaucoding.com"
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded primary-button text-primary-cta-text font-medium text-base transition-all w-full sm:w-auto"
                >
                  <Mail className="w-5 h-5" />
                  <span>Send an Email</span>
                </a>

                <a
                  href="tel:+15551234567"
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded secondary-button text-secondary-cta-text font-medium text-base transition-all w-full sm:w-auto"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}