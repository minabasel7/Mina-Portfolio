"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/80 z-10 backdrop-blur-[2px]"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ backgroundImage: 'url(/hero-bg.jpg)' }}
        ></div>
        {/* Gradient fades at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent z-10"></div>
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new projects
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Repair, Validate & Optimize <br className="hidden md:block"/> IFC Files in Hours — <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent glow-text">Not Days.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto mb-10 leading-relaxed">
            Helping AEC professionals improve IFC quality, interoperability, and BIM workflows through Bonsai, OpenBIM, and automation.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="mailto:minabasely7@gmail.com" className="w-full sm:w-auto px-8 py-3 rounded-full bg-foreground text-background font-medium hover:scale-105 transition-transform">
              Contact Me
            </a>
            <a href="mailto:minabasely7@gmail.com?subject=Quote Request" className="w-full sm:w-auto px-8 py-3 rounded-full glass-card hover:bg-white/10 transition-colors font-medium border border-white/20">
              Request a Quote
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
