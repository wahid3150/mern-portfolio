import { useEffect, useState } from "react";
import { CheckCircle2, Target, Zap, TrendingUp } from "lucide-react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("about-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const highlights = [
    {
      icon: Target,
      title: "Enterprise Architecture",
      description: "Designing scalable, maintainable systems using industry best practices and proven patterns"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "30% reduction in API response times through advanced query optimization and caching"
    },
    {
      icon: CheckCircle2,
      title: "Security & Compliance",
      description: "JWT authentication, RBAC, encryption, and comprehensive security implementations"
    },
    {
      icon: TrendingUp,
      title: "Scalable Solutions",
      description: "Building systems that grow with your business from MVP to enterprise scale"
    }
  ];

  return (
    <section id="about-section" className="py-20 md:py-32 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-emerald-50/15 rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-100 to-emerald-50 border border-emerald-300 rounded-full mb-4 shadow-lg">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
            <span className="text-emerald-700 text-sm font-bold uppercase tracking-wider">Professional Profile</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Full-Stack MERN Developer with Backend Expertise
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl font-medium leading-relaxed">
            I specialize in building enterprise-grade full-stack applications with a strong focus on backend architecture. With 1+ years at leading tech companies, I've architected and delivered 100+ production APIs serving millions of requests.
          </p>
        </div>

        {/* Highlights grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`group relative transform transition-all duration-700 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-emerald-50/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative bg-white border-2 border-slate-200 group-hover:border-emerald-400 rounded-2xl p-6 h-full transition-all duration-300 hover:shadow-xl hover:shadow-emerald-100/50">
                  <div className="p-3 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-emerald-700" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed content */}
        <div
          className={`space-y-8 transform transition-all duration-1000 delay-200 ${
            isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
          }`}
        >
          {/* Main paragraphs */}
          <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
            <p>
              My expertise spans the entire MERN stack, with particular depth in backend architecture and API design. I've built robust systems that handle complex business logic, real-time data processing, and high-traffic scenarios. Every solution I create prioritizes security, performance, and maintainability.
            </p>

            <p>
              At BitCoderLabs, I led the development of 100+ RESTful APIs, implemented enterprise-grade authentication systems, and optimized database queries that reduced response times by 30%. I work seamlessly with frontend teams to ensure smooth integration and deliver cohesive full-stack solutions.
            </p>

            <p>
              Beyond coding, I'm passionate about clean architecture, best practices, and continuous improvement. I believe in writing code that's not just functional, but elegant, maintainable, and ready for production from day one.
            </p>
          </div>

          {/* Skills matrix */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-8 bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-200 rounded-2xl hover:border-emerald-400 transition-all hover:shadow-lg">
              <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-3 text-lg">
                <span className="w-3 h-3 bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-full" />
                Core MERN Expertise
              </h4>
              <ul className="space-y-3">
                {[
                  "Node.js & Express.js Backend Development",
                  "MongoDB & Advanced Database Design",
                  "RESTful API Architecture & Design",
                  "JWT Authentication & RBAC Systems",
                  "React Integration & Full-Stack Workflows",
                  "Performance Optimization & Scaling"
                ].map((skill) => (
                  <li key={skill} className="flex items-start gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 rounded-2xl hover:border-blue-400 transition-all hover:shadow-lg">
              <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-3 text-lg">
                <span className="w-3 h-3 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full" />
                Advanced Capabilities
              </h4>
              <ul className="space-y-3">
                {[
                  "API Security & Data Protection",
                  "Cloud Deployment & DevOps",
                  "Database Query Optimization",
                  "Microservices Architecture",
                  "API Testing & Documentation",
                  "Agile & Team Collaboration"
                ].map((skill) => (
                  <li key={skill} className="flex items-start gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
