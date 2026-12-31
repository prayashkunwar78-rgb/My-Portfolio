import About from "./components/About";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import FeaturedProject from "./components/FeaturedProject";
import Hero from "./components/Hero";
import Skills from "./components/Skills";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProject />
      <Experience />
      <Skills />
      <About />
      <Education />
      <Certifications />
      <Contact />
    </>
  );
}
