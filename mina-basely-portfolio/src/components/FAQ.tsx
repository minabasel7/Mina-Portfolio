"use client";

import { AnimatedSection } from "./ui/AnimatedSection";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "./ui/Card";

const faqs = [
  { q: "What is OpenBIM?", a: "OpenBIM is a collaborative approach to the design, construction, and operation of buildings based on open standards and workflows, independent of the software used." },
  { q: "How fast can you repair an IFC file?", a: "Depending on the complexity, automated workflows allow me to validate and repair most IFC files within a few hours to a single day." },
  { q: "Why use Bonsai instead of native tools?", a: "Bonsai operates directly on the IFC schema without translating it into proprietary formats, preventing data loss and providing ultimate control over the BIM data." },
  { q: "Do you offer custom BIM automation?", a: "Yes, I develop custom Python scripts and rulesets to automate repetitive tasks specific to your firm's workflows." }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white/[0.02]">
      <div className="max-w-3xl mx-auto px-6">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
        </AnimatedSection>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <div 
                  className={cn(
                    "glass-card p-0 overflow-hidden transition-colors border-white/5",
                    isOpen ? "bg-white/[0.05] border-white/20" : "hover:bg-white/[0.03]"
                  )}
                >
                  <button 
                    className="w-full text-left px-6 py-5 flex items-center justify-between font-medium text-lg"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    {faq.q}
                    <ChevronDown className={cn("w-5 h-5 transition-transform duration-300", isOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-6 pb-5 text-foreground/70 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
