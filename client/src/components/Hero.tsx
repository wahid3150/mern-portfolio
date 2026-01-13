import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import { useEffect, useState } from "react";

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
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20 bg-gradient-to-br from-white via-slate-50 to-emerald-50"
    >
      {/* Subtle background elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-50/20 rounded-full blur-3xl" />

      <div className="relative z-10 container max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-emerald-100 border border-emerald-300 rounded-lg">
                <span className="text-emerald-700 font-semibold text-sm">MERN Stack Developer</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                Building Secure,
                <span className="block text-emerald-600">Scalable Systems</span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                I craft production-ready backend systems and full-stack web applications with a focus on security, performance, and real-world business impact.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={() => scrollToSection("experience")}
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold group"
              >
                View Experience
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                variant="outline"
                className="border-emerald-300 hover:bg-emerald-50 text-slate-900"
              >
                Contact Me
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-emerald-300 hover:bg-emerald-50 text-slate-900"
                onClick={() => {
                  alert("CV download functionality would be implemented here");
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-emerald-600">100+</div>
                <div className="text-sm text-slate-600">APIs Built</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-emerald-600">1+</div>
                <div className="text-sm text-slate-600">Years Experience</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-emerald-600">4</div>
                <div className="text-sm text-slate-600">Certifications</div>
              </div>
            </div>
          </div>

          {/* Right side - Profile Picture */}
          <div
            className={`hidden md:flex justify-center transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="relative w-full max-w-sm">
              {/* Decorative circle background */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-200/30 to-emerald-100/20 rounded-full blur-2xl" />

              {/* Profile image container */}
              <div className="relative bg-white border-2 border-emerald-200 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 p-1">
                <img
                  src="/images/profile.png"
                  alt="Wahid Ali"
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white border-2 border-emerald-200 rounded-2xl p-4 shadow-lg">
                <div className="text-center space-y-1">
                  <div className="text-2xl font-bold text-emerald-600">Full Stack</div>
                  <div className="text-xs text-slate-600">MERN Developer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-emerald-400 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-emerald-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
