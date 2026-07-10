import Experience from "@/components/Experience"
import Hero from "../components/Hero"
import { Projects } from "@/components/Projects"
import { About } from "@/components/About"
import { Education } from "@/components/Education"
import Contact from "@/components/Contact"
import { Footer } from "@/components/Footer"

const Home = () => {
  return (
    <div className="min-h-screen w-full max-w-6xl mx-auto overflow-x-hidden px-3 sm:px-4 md:px-8 lg:px-12 py-6 sm:py-10 font-stack relative">
      <Hero />
      <div id="experience" className="scroll-mt-16 pt-2 sm:pt-4">
        <Experience />
      </div>
      <div className="premium-divider my-8 sm:my-10" />
      <div id="projects" className="scroll-mt-16">
        <Projects />
      </div>
      <div className="premium-divider my-8 sm:my-10" />
      <div id="about" className="scroll-mt-16">
        <About />
      </div>
      <div className="premium-divider my-8 sm:my-10" />
      <Education />
      <div className="premium-divider my-8 sm:my-10" />
      <div id="contact" className="scroll-mt-16">
        <Contact />
      </div>
      <Footer />
    </div>
  )
}

export default Home
