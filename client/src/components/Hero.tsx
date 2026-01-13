import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Zap, Shield } from "lucide-react";
import { useEffect, useState } from "react";
import { useNotification } from "@/contexts/NotificationContext";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { addNotification } = useNotification();

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const features = [
    { icon: Code2, label: "Full-Stack MERN", value: "Complete Solutions" },
    { icon: Zap, label: "High Performance", value: "30% Faster APIs" },
    { icon: Shield, label: "Enterprise Security", value: "Production Ready" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20">
      {/* Premium gradient background with animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-emerald-50/40 to-slate-50">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-emerald-200/30 to-transparent rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-emerald-100/20 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-gradient-to-br from-blue-100/10 to-transparent rounded-full blur-3xl animate-bounce-in" />
      </div>

      <div className="relative z-10 container max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"
            }`}
          >
            {/* Premium badge with animation */}
            <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-100 to-emerald-50 border border-emerald-300 rounded-full shadow-lg hover:shadow-emerald-200/50 transition-all animate-bounce-in hover:scale-105 cursor-pointer">
              <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
              <span className="text-emerald-700 font-semibold text-sm">Available for Premium Projects</span>
            </div>

            {/* Main heading with staggered animation */}
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl font-bold text-slate-900 leading-tight">
                <span className="block animate-slide-left">MERN Stack</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 animate-slide-right" style={{ animationDelay: "0.1s" }}>
                  Developer
                </span>
              </h1>

              <p className="text-xl text-slate-600 leading-relaxed max-w-lg font-medium animate-slide-left" style={{ animationDelay: "0.2s" }}>
                Building enterprise-grade full-stack applications with secure backends, scalable architectures, and seamless integrations. 1+ years of proven expertise at leading tech companies.
              </p>
            </div>

            {/* Feature highlights with staggered animation */}
            <div className="grid grid-cols-3 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="group p-4 bg-white/60 backdrop-blur-sm border border-slate-200 rounded-xl hover:border-emerald-400 hover:bg-white hover:shadow-lg transition-all duration-300 animate-bounce-in hover:scale-110 cursor-pointer"
                    style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                  >
                    <Icon className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 group-hover:rotate-12 transition-all" />
                    <div className="text-xs font-semibold text-slate-600 group-hover:text-emerald-700 transition-colors">
                      {feature.label}
                    </div>
                    <div className="text-sm font-bold text-slate-900 mt-1">{feature.value}</div>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons with animation */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-slide-left" style={{ animationDelay: "0.4s" }}>
              <Button
              onClick={() => {
                addNotification("Scrolling to your work...", "info", 1500);
                scrollToSection("experience");
              }}
              size="lg"
              className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-bold shadow-xl hover:shadow-2xl hover:shadow-emerald-500/40 transition-all group hover:scale-105 active:scale-95"
            >
              View My Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

              <Button
                onClick={() => {
                  addNotification("Scrolling to contact section...", "info", 1500);
                  scrollToSection("contact");
                }}
                size="lg"
                variant="outline"
                className="border-2 border-emerald-300 hover:bg-emerald-50 text-slate-900 font-bold hover:scale-105 active:scale-95 transition-all"
              >
                Get in Touch
              </Button>
            </div>

            {/* Stats with animation */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200 animate-slide-left" style={{ animationDelay: "0.5s" }}>
              <div className="space-y-2 group cursor-pointer">
                <div className="text-4xl font-bold text-emerald-600 group-hover:scale-110 transition-transform">100+</div>
                <div className="text-sm text-slate-600 font-semibold group-hover:text-emerald-700 transition-colors">APIs Built</div>
              </div>
              <div className="space-y-2 group cursor-pointer">
                <div className="text-4xl font-bold text-emerald-600 group-hover:scale-110 transition-transform">2</div>
                <div className="text-sm text-slate-600 font-semibold group-hover:text-emerald-700 transition-colors">Companies</div>
              </div>
              <div className="space-y-2 group cursor-pointer">
                <div className="text-4xl font-bold text-emerald-600 group-hover:scale-110 transition-transform">4</div>
                <div className="text-sm text-slate-600 font-semibold group-hover:text-emerald-700 transition-colors">Certifications</div>
              </div>
            </div>
          </div>

          {/* Right side - Profile Picture with advanced animation */}
          <div
            className={`hidden md:flex justify-center transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
            }`}
          >
            <div className="relative w-full max-w-sm animate-float">
              {/* Decorative elements with animation */}
              <div className="absolute -inset-12 bg-gradient-to-br from-emerald-200/50 to-emerald-100/20 rounded-3xl blur-3xl animate-pulse" />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/40 to-transparent rounded-3xl animate-glow" />

              {/* Profile image container */}
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 p-2 border-2 border-emerald-200/50 hover:border-emerald-400 group hover:scale-105 cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src="/images/profile.png"
                    alt="Wahid Ali"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Floating badge with animation */}
              <div className="absolute -bottom-8 -right-8 bg-gradient-to-br from-emerald-600 to-emerald-500 rounded-3xl p-6 shadow-2xl text-white border-4 border-white hover:shadow-3xl hover:scale-110 transition-all cursor-pointer animate-bounce-in group">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm group-hover:rotate-12 transition-transform">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-lg">Full Stack</div>
                    <div className="text-xs opacity-90 font-semibold">MERN Expert</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator with animation */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-emerald-400 rounded-full flex items-start justify-center p-2 hover:border-emerald-600 transition-colors cursor-pointer">
          <div className="w-1 h-2 bg-emerald-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
