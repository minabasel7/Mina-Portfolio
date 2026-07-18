import { AnimatedSection } from "./ui/AnimatedSection";
import { Card } from "./ui/Card";
import { CheckCircle2 } from "lucide-react";

const services = [
  "IFC Validation",
  "IFC Repair",
  "IFC Optimization",
  "IFC Quality Assurance",
  "IFC Coordination",
  "OpenBIM Consulting",
  "Bonsai BIM Modeling",
  "BIM Automation",
  "Custom Bonsai Scripts",
  "IFC File Conversion"
];

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="mb-16 md:flex justify-between items-end">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Services</h2>
            <p className="text-foreground/60 max-w-xl">Specialized OpenBIM solutions designed for speed, accuracy, and full compliance with industry standards.</p>
          </div>
          <div className="mt-6 md:mt-0">
            <a href="mailto:minabasely7@gmail.com" className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2 transition-colors">
              Request a specific service <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.05}>
              <Card className="flex items-center gap-4 p-4 md:p-6 group cursor-default">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="font-medium text-lg">{service}</span>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
