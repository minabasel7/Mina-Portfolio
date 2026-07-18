import { AnimatedSection } from "./ui/AnimatedSection";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-8 rounded-full"></div>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            Hi, I&apos;m Mina Basely, a Bonsai (OpenBIM) Specialist focused on helping AEC professionals validate, repair, optimize, and automate IFC workflows. 
            My goal is to improve interoperability, reduce repetitive manual work, and deliver reliable OpenBIM solutions quickly and affordably. 
            By leveraging automation and deep expertise in the buildingSMART standards, I turn chaotic data into clean, usable IFC deliverables.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
