import SmoothScroll from "@/components/smoothscroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Project";
import PhotoReveal from "@/components/PhotoReveal";
import Contact from "@/components/Contact";
import IntroLoader from "@/components/introloader";

export default function Home() {
  return (
    <>
      {/* Cinematic Intro */}
      <IntroLoader />

      {/* Fixed Navbar */}
      <Navbar />

      {/* Smooth Scroll Wrapper */}
      <SmoothScroll>
        <main>
          <Hero />
          <About />
          <Projects />
          <PhotoReveal />
          <Contact />
        </main>
      </SmoothScroll>
    </>
  );
}
