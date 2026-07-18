import { AnimatedSection } from "./ui/AnimatedSection";
import { AlertCircle, Clock, Link2Off, RefreshCw, Layers } from "lucide-react";
import { Card } from "./ui/Card";

const problems = [
  { icon: AlertCircle, title: "IFC Validation Problems", desc: "Clashing elements, missing properties, and non-compliant geometry." },
  { icon: Link2Off, title: "Interoperability Issues", desc: "Data loss between Revit, Archicad, Tekla, and other BIM authoring tools." },
  { icon: Clock, title: "Time-Consuming Manual Validation", desc: "Spending days manually checking models instead of using automated rulesets." },
  { icon: RefreshCw, title: "IFC Repair and Cleanup", desc: "Struggling with bloated, unoptimized files that crash viewing software." },
  { icon: Layers, title: "Workflow Inefficiencies", desc: "Lack of standardization leading to chaotic OpenBIM coordination." }
];

export function Problems() {
  return (
    <section className="py-24 bg-white/[0.02] border-y border-white/[0.05]">
      <div className="max-w-6xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Problems I Solve</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">Common challenges in the AEC industry that I eliminate through targeted Bonsai and OpenBIM strategies.</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((prob, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.1}>
              <Card className="h-full">
                <prob.icon className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">{prob.title}</h3>
                <p className="text-foreground/70">{prob.desc}</p>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
