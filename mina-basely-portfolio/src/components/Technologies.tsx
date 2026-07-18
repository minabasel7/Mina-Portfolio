import { AnimatedSection } from "./ui/AnimatedSection";

const tech = [
  "Bonsai", "Blender", "IfcOpenShell", "buildingSMART IFC", 
  "Solibri", "IDS", "BCF", "Python", "GitHub"
];

export function Technologies() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-12 text-center">
        <AnimatedSection>
          <h2 className="text-2xl font-bold mb-2">Powered by the Best in OpenBIM</h2>
          <p className="text-foreground/50 text-sm">Built on a foundation of open standards and powerful tools.</p>
        </AnimatedSection>
      </div>

      <div className="relative w-full overflow-hidden flex">
        {/* Left Fade */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10"></div>
        {/* Right Fade */}
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10"></div>
        
        <div className="flex animate-marquee whitespace-nowrap items-center">
          {[...tech, ...tech, ...tech].map((item, idx) => (
            <div key={idx} className="mx-8 text-2xl md:text-4xl font-bold text-foreground/10 hover:text-foreground/30 transition-colors cursor-default">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
