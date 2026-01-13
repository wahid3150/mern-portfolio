import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Hero Section Component
 * Design: Modern Minimalist with Depth
 * - Deep slate background with tech-inspired geometric patterns
 * - Electric blue accent for CTAs
 * - Smooth scroll-triggered animations
 * - Asymmetric layout with floating elements
 */

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20"
      style={{
        backgroundImage: "url('/images/hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80" />

      {/* Animated background elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Content */}
      <div className="relative z-10 container max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-lg">
                <span className="text-accent font-semibold text-sm">MERN Stack Developer</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
                Building Secure,
                <span className="block text-accent">Scalable Systems</span>
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                I craft production-ready backend systems and full-stack web applications with a focus on security, performance, and real-world business impact.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={() => scrollToSection("experience")}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold group"
              >
                View Experience
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                variant="outline"
                className="border-accent/30 hover:bg-accent/10 text-foreground"
              >
                Contact Me
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-accent/30 hover:bg-accent/10 text-foreground"
                onClick={() => {
                  // In a real scenario, this would trigger a CV download
                  alert("CV download functionality would be implemented here");
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-accent">100+</div>
                <div className="text-sm text-muted-foreground">APIs Built</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-accent">1+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-accent">4</div>
                <div className="text-sm text-muted-foreground">Certifications</div>
              </div>
            </div>
          </div>

          {/* Right side - Floating card */}
          <div
            className={`hidden md:flex justify-center transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="relative w-full max-w-sm">
              {/* Floating card with gradient border */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl blur-xl" />

              <div className="relative bg-card/50 backdrop-blur-md border border-accent/20 rounded-2xl p-8 space-y-6 hover:border-accent/40 transition-colors duration-300">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground">Tech Stack</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {["Node.js", "Express", "MongoDB", "React", "JWT Auth", "REST APIs"].map((tech) => (
                      <div key={tech} className="px-3 py-2 bg-accent/10 border border-accent/20 rounded-lg text-sm text-foreground hover:bg-accent/20 transition-colors">
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-border/50">
                  <p className="text-sm text-muted-foreground">
                    Specialized in backend architecture, API security, and scalable server-side development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-accent rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
