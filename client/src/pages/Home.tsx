import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

/**
 * Home Page - Complete Portfolio
 * Design: Modern Minimalist with Depth
 * Features:
 * - Professional hero section with CTA buttons
 * - About section with floating card design
 * - Skills grid with category cards
 * - Experience timeline
 * - Services showcase
 * - Certifications display
 * - Education background
 * - Contact section with social links
 * - Responsive navigation header
 * - Professional footer
 */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
