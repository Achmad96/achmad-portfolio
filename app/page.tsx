import Navbar from "@/components/Navbar";
import ScrollUnderlay from "@/components/ScrollUnderlay";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <ScrollUnderlay />
      <Navbar />

      <main id="main" className="relative z-10 flex-1">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
