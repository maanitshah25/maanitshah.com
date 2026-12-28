import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import About from "@/components/About";
import Projects from "@/components/Projects";
import AskCaesar from "@/components/AskCaesar";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="px-5 md:px-10">
        <Hero />
        <StatsStrip />
        <About />
        <Projects />
        <AskCaesar />
        <Experience />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}
