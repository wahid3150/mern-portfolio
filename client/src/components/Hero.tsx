import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Sparkles, Code2 } from "lucide-react";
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20 bg-gradient-to-br from-white via-emerald-50/30 to-slate-50">
      {/* Animated background elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-100/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-100/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 container max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-100 to-emerald-50 border border-emerald-300 rounded-full">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-700 font-semibold text-sm">Available for Projects</span>
            </div>

            {/* Main heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
                MERN Stack Developer
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-500">
                  Building Scalable Applications
                </span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                Full-stack developer with strong backend expertise. I build complete MERN applications from database design to frontend integration. Specialized in secure APIs, scalable architectures, and production-ready solutions. 1+ years of professional experience at leading tech companies.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-6">
              <div className="space-y-1">
                <div className="text-3xl font-bold text-emerald-600">100+</div>
                <div className="text-sm text-slate-600">APIs Built</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-emerald-600">30%</div>
                <div className="text-sm text-slate-600">Performance Gain</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-emerald-600">2</div>
                <div className="text-sm text-slate-600">Companies</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={() => scrollToSection("experience")}
                size="lg"
                className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold group shadow-lg hover:shadow-xl transition-all"
              >
                View My Work
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                variant="outline"
                className="border-2 border-emerald-300 hover:bg-emerald-50 text-slate-900 font-semibold"
              >
                Get in Touch
              </Button>
            </div>

            {/* Tech stack preview */}
            <div className="flex items-center gap-3 pt-4">
              <span className="text-sm text-slate-600 font-semibold">Tech Stack:</span>
              <div className="flex gap-2 flex-wrap">
                {["Node.js", "Express", "MongoDB", "React", "JWT"].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - Profile Picture with enhanced design */}
          <div
            className={`hidden md:flex justify-center transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="relative w-full max-w-sm">
              {/* Decorative elements */}
              <div className="absolute -inset-8 bg-gradient-to-br from-emerald-200/40 to-emerald-100/20 rounded-3xl blur-2xl" />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-transparent rounded-3xl" />

              {/* Profile image container with modern border */}
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 p-2 border-2 border-emerald-200/50">
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src="/images/profile.png"
                    alt="Wahid Ali"
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-2xl p-4 shadow-xl text-white border-2 border-white">
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5" />
                  <div>
                    <div className="font-bold text-sm">Full Stack</div>
                    <div className="text-xs opacity-90">MERN Expert</div>
                  </div>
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
