"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Download, Mail, MapPin, GraduationCap, Code2, Wrench, Languages, Briefcase } from "lucide-react";

export default function CVPage() {
  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="flex-grow max-w-5xl mx-auto w-full px-6 pt-32 pb-24">
        {/* Actions Bar */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Curriculum Vitae</h1>
          <button 
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card hover:bg-white/10 transition-colors text-sm font-medium print:hidden"
          >
            <Download className="w-4 h-4" />
            Save as PDF
          </button>
        </div>

        {/* CV Document Area */}
        <div className="glass-card p-8 md:p-12 relative overflow-hidden bg-white/[0.02]">
          {/* Subtle background gradient */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>

          {/* Header */}
          <header className="border-b border-white/10 pb-8 mb-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">Mina Basely</h2>
            <p className="text-xl text-primary font-medium mb-6">Bonsai (OpenBIM) Specialist | Civil Engineer</p>
            
            <div className="flex flex-wrap gap-4 md:gap-8 text-foreground/70 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:minabasely7@gmail.com" className="hover:text-primary transition-colors">minabasely7@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Cairo, Egypt</span>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Left Column (Main Content) */}
            <div className="md:col-span-2 space-y-12">
              
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <h3 className="text-2xl font-bold">Professional Summary</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed">
                  Highly motivated Civil Engineering student in my graduation year, specializing in OpenBIM, IFC workflows, and BIM automation. Passionate about bridging the gap between structural engineering and cutting-edge buildingSMART standards. Leveraging tools like Bonsai, IfcOpenShell, and Python to eliminate manual workflow inefficiencies, repair complex IFC models, and ensure flawless data interoperability across the AEC industry.
                </p>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h3 className="text-2xl font-bold">Education</h3>
                </div>
                <div className="pl-4 border-l border-white/10">
                  <div className="relative">
                    <div className="absolute w-3 h-3 bg-primary rounded-full -left-[23px] top-1.5 ring-4 ring-background"></div>
                    <h4 className="text-xl font-semibold">Bachelor's Degree in Civil Engineering</h4>
                    <p className="text-primary mt-1 mb-2">Higher Engineering Institute of 15 May</p>
                    <p className="text-foreground/60 text-sm mb-3">Cairo, Egypt | Graduation Year: Currently Enrolled</p>
                    <p className="text-foreground/80 leading-relaxed text-sm">
                      Combining core civil and structural engineering principles with modern BIM methodologies. Focusing graduation studies on the implementation of OpenBIM and automated validation workflows to solve real-world industry challenges.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <h3 className="text-2xl font-bold">OpenBIM Application & Projects</h3>
                </div>
                <p className="text-foreground/80 leading-relaxed mb-4">
                  As an emerging specialist, I apply my academic background to practical OpenBIM problem-solving:
                </p>
                <ul className="space-y-3 text-foreground/80 list-disc list-inside marker:text-primary">
                  <li><strong className="text-foreground">IFC Quality Assurance:</strong> Identifying clashing elements and missing properties using algorithmic checks.</li>
                  <li><strong className="text-foreground">BIM Automation:</strong> Writing custom scripts to automate data extraction and geometry repair.</li>
                  <li><strong className="text-foreground">Interoperability:</strong> Ensuring seamless data translation between proprietary modeling software and the open buildingSMART schema.</li>
                </ul>
              </section>

            </div>

            {/* Right Column (Sidebar) */}
            <div className="space-y-12">
              
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold">Technical Skills</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground/50 uppercase tracking-wider mb-3">BIM & OpenBIM</h4>
                    <div className="flex flex-wrap gap-2">
                      {["Bonsai", "IfcOpenShell", "Solibri", "IFC Schema", "BCF", "IDS"].map(skill => (
                        <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-sm">{skill}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-foreground/50 uppercase tracking-wider mb-3">Software & Programming</h4>
                    <div className="flex flex-wrap gap-2">
                      {["Python", "Blender", "BIM Automation", "Data Repair"].map(skill => (
                        <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-sm">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Languages className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl font-bold">Languages</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="font-medium">Arabic</span>
                    <span className="text-foreground/60 text-sm">Native</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="font-medium">English</span>
                    <span className="text-foreground/60 text-sm">Fluent</span>
                  </div>
                </div>
              </section>

            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
