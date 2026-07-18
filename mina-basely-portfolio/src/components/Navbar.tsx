import Link from "next/link";

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 glass-card !rounded-none !border-t-0 !border-x-0 border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg tracking-tight">
          Mina Basely
        </Link>
        <nav className="hidden md:flex gap-6 text-sm text-foreground/80">
          <Link href="/#about" className="hover:text-foreground transition-colors">About</Link>
          <Link href="/#services" className="hover:text-foreground transition-colors">Services</Link>
          <Link href="/#workflow" className="hover:text-foreground transition-colors">Workflow</Link>
          <Link href="/#faq" className="hover:text-foreground transition-colors">FAQ</Link>
          <Link href="/cv" className="text-primary hover:text-primary/80 font-medium transition-colors">CV</Link>
        </nav>
        <a 
          href="mailto:minabasely7@gmail.com" 
          className="text-sm font-medium px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          Contact Me
        </a>
      </div>
    </header>
  );
}
