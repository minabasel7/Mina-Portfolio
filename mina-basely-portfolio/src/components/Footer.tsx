export function Footer() {
  return (
    <footer className="py-12 border-t border-white/[0.05] relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none blur-[100px] rounded-full scale-150 transform translate-y-1/2"></div>
      <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to optimize your OpenBIM workflow?</h2>
        <p className="text-lg text-foreground/70 mb-10 max-w-2xl">
          Stop wasting days on manual IFC cleanup. Let's automate your processes and guarantee high-quality deliverables.
        </p>
        <a href="mailto:minabasely7@gmail.com?subject=Quote Request" className="px-8 py-4 rounded-full bg-foreground text-background font-bold text-lg hover:scale-105 transition-transform">
          Request a Quote Today
        </a>
        
        <div className="mt-24 w-full flex flex-col md:flex-row justify-between items-center text-sm text-foreground/40 border-t border-white/10 pt-8">
          <p>© {new Date().getFullYear()} Mina Basely. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
