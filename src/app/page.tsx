import Preloader from "@/components/Preloader";
import Hero from "@/components/sections/Hero";
import Highlights from "@/components/sections/Highlights";
import CompanyWork from "@/components/sections/CompanyWork";
import VideoShowcase from "@/components/sections/VideoShowcase";
import Automations from "@/components/sections/Automations";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Timeline from "@/components/sections/Timeline";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <Hero />
      <Highlights />
      <CompanyWork />
      <VideoShowcase />
      <Automations />
      <Projects />
      <About />
      <Skills />
      <Timeline />
      <Services />
      <Contact />
    </>
  );
}
