import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { TechStack } from "@/components/TechStack";
import { Contact } from "@/components/Contact";
import { Projects } from "@/components/Projects";
import { Pricing } from "@/components/Pricing";
import { Stats } from "@/components/Stats";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <div className="section-divider max-w-5xl mx-auto" />
        <About />
        <div className="section-divider max-w-5xl mx-auto" />
        <TechStack />
        <div className="section-divider max-w-5xl mx-auto" />
        <Projects />
        <div className="section-divider max-w-5xl mx-auto" />
        <Stats />
        <div className="section-divider max-w-5xl mx-auto" />
        <Pricing />
        <div className="section-divider max-w-5xl mx-auto" />
        <Contact />
      </main>
    </>
  );
}
