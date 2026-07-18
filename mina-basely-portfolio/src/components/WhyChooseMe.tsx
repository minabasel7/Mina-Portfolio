import { AnimatedSection } from "./ui/AnimatedSection";
import { Zap, DollarSign, Bot, Code2, TreePine, FileCheck } from "lucide-react";

const reasons = [
  { icon: Zap, title: "Fast Turnaround", desc: "Automated workflows allow for validation and repair in hours, not days." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Efficient processes mean lower costs without compromising quality." },
  { icon: Bot, title: "Automation-First", desc: "Leveraging scripts and algorithms to eliminate human error." },
  { icon: Code2, title: "OpenBIM Specialization", desc: "Deep understanding of IFC schemas and buildingSMART standards." },
  { icon: TreePine, title: "Bonsai Expertise", desc: "Advanced utilization of Bonsai for precise BIM manipulation." },
  { icon: FileCheck, title: "Clean Deliverables", desc: "Reliable, optimized, and software-agnostic IFC files every time." }
];

export function WhyChooseMe() {
  return (
    <section className="py-24 bg-gradient-to-b from-transparent to-white/[0.02]">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Me</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {reasons.map((reason, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.1} className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-foreground">
                  <reason.icon className="w-6 h-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{reason.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{reason.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
