import { AnimatedSection } from "./ui/AnimatedSection";

const steps = [
  { step: "01", title: "Receive IFC", desc: "Upload your existing IFC models." },
  { step: "02", title: "Analyze", desc: "Automated scan to detect schema and geometry issues." },
  { step: "03", title: "Validate", desc: "Check against buildingSMART and project-specific requirements." },
  { step: "04", title: "Repair", desc: "Algorithmic and manual correction of data and geometry." },
  { step: "05", title: "Quality Check", desc: "Final verification in Solibri/Bonsai." },
  { step: "06", title: "Deliver", desc: "Clean, optimized, and reliable IFC deliverables returned." }
];

export function Workflow() {
  return (
    <section id="workflow" className="py-24 border-y border-white/[0.05] grid-bg relative">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-0"></div>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">The Workflow</h2>
          <p className="text-foreground/60 max-w-xl mx-auto">A streamlined, transparent process from start to finish.</p>
        </AnimatedSection>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-white/[0.1] -z-10 -translate-y-1/2"></div>
          
          {steps.map((step, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.1} className="w-full md:w-1/6 px-4 mb-8 md:mb-0">
              <div className="flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-background border border-white/20 flex items-center justify-center text-sm font-bold mb-4 glow-text text-primary">
                  {step.step}
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-xs text-foreground/60">{step.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
