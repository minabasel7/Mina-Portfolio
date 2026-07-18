import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Problems } from "@/components/Problems";
import { Services } from "@/components/Services";
import { WhyChooseMe } from "@/components/WhyChooseMe";
import { Workflow } from "@/components/Workflow";
import { Technologies } from "@/components/Technologies";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Problems />
      <Services />
      <WhyChooseMe />
      <Workflow />
      <Technologies />
      <FAQ />
      <Footer />
    </main>
  );
}
