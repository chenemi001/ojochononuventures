
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import CEO from "@/components/CEO";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Projects from "@/components/Projects";
import CallToAction from "@/components/CallToAction";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import HeroIntro from "@/components/HeroIntro";
import { MotionProvider, ScrollProgress } from "@/components/motion";

export default function Home() {
  return (
    <MotionProvider>
    <ScrollProgress />
    <main className="min-h-screen w-full bg-white">

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#101820]"
      >
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="/videos/hero-construction.mp4"
            type="video/mp4"
          />
        </video>

        {/* Soft dark tint */}
        <div className="absolute inset-0 bg-[#07111c]/35" />

        {/* Light top gradient so the navbar stays readable */}
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#07111c]/60 to-transparent" />

        {/* Navigation */}
        <Navbar />

        {/* Hero Text */}
        <HeroIntro />
      </section>

      {/* WEBSITE SECTIONS */}
      <About />
      <Services />
      <WhyChooseUs />
      <Projects />
      <CallToAction />
      <Contact />
      <CEO />
      <Footer />

    </main>
    </MotionProvider>
  );
}
