import { useEffect, useState } from "react";
import { CheckCircle2, Target, Zap } from "lucide-react";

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
      title: "Backend Architecture",
      description: "Expert in designing scalable, maintainable backend systems using MVC patterns and best practices"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Reduced API response times by 30% through query optimization and efficient database design"
    },
    {
      icon: CheckCircle2,
      title: "Security & Authentication",
      description: "Implemented JWT-based auth, RBAC, and secure middleware for production applications"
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
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 border border-emerald-300 rounded-full mb-4">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
            <span className="text-emerald-700 text-sm font-semibold">WHO I AM</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Full-Stack MERN Developer with Backend Expertise
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl">
            I'm a MERN Stack Developer specializing in building secure, scalable backend systems. With 1+ years of professional experience at leading tech companies, I've developed 100+ production-ready APIs and helped teams deliver high-performance applications.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-1 gap-12">
          {/* Main content */}
          <div
            className={`space-y-8 transform transition-all duration-1000 delay-200 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            {/* Experience summary */}
            <div className="grid md:grid-cols-3 gap-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="group p-6 bg-white border-2 border-emerald-200 rounded-2xl hover:border-emerald-400 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="p-3 bg-emerald-100 rounded-lg w-fit mb-4 group-hover:bg-emerald-200 transition-colors">
                      <Icon className="w-6 h-6 text-emerald-700" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm">{item.description}</p>
                  </div>
                );
              })}
            </div>

            {/* Detailed description */}
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                My journey as a MERN Stack Developer has been focused on building complete web applications from database to user interface. At BitCoderLabs, I developed and maintained 100+ RESTful APIs, implemented complex authentication systems, integrated with React frontends, and optimized database queries that reduced response times by 30%.
              </p>

              <p>
                I believe in writing code that's not just functional, but maintainable, secure, and scalable. Every API I build follows industry best practices—from proper error handling and input validation to comprehensive logging and monitoring.
              </p>

              <p>
                Beyond coding, I'm passionate about collaborating with frontend teams to deliver seamless full-stack solutions. I've worked with diverse teams to integrate complex backend systems with modern React frontends, ensuring smooth communication through well-documented APIs.
              </p>
            </div>

            {/* Skills matrix */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-200 rounded-2xl">
                <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                  Core Expertise
                </h4>
                <ul className="space-y-2">
                  {["Node.js & Express", "MongoDB & Database Design", "REST API Development", "JWT Authentication"].map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-200 rounded-2xl">
                <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-600 rounded-full" />
                  Additional Skills
                </h4>
                <ul className="space-y-2">
                  {["API Security & RBAC", "Performance Optimization", "Cloud Deployment", "Agile Development"].map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
