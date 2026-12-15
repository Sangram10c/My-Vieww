import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import Experience from "@/components/Experience";
import { Projects } from "@/components/Projects";
import Skills from "@/components/Skills";
import { About } from "@/components/About";
import Terminal from "@/components/Terminal";
import Playground from "@/components/Playground";
import Contact from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main id="top">
        <Hero />
        <Overview />
        <Experience />
        <Projects />
        <Skills />
        <About />
        <Terminal />
        <Playground />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
