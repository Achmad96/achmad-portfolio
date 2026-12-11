import Navbar from "@/components/Navbar";
import ScrollUnderlay from "@/components/ScrollUnderlay";
import Hero from "@/components/Hero";
import HomeSections, { LazyHomeFooter } from "@/components/HomeSections";

export default function HomePage() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <ScrollUnderlay />
      <Navbar />

      <main id="main" className="relative z-10 flex-1">
        <Hero />
        <HomeSections />
      </main>

      <LazyHomeFooter />
    </div>
  );
}
