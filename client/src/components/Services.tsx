import { useEffect, useState } from "react";
import { Zap, Lock, Database, Wrench, Rocket, LifeBuoy } from "lucide-react";

const services = [
  {
    title: "Full Stack MERN Development",
    description: "End-to-end web application development using MongoDB, Express, React, and Node.js.",
    icon: Zap,
  },
  {
    title: "Backend API Development",
    description: "Secure, scalable REST APIs with authentication, authorization, and performance optimization.",
    icon: Rocket,
  },
  {
    title: "Authentication & Security",
    description: "JWT-based authentication, RBAC, data validation, and secure API design.",
    icon: Lock,
  },
  {
    title: "Database Design & Optimization",
    description: "Efficient MongoDB schemas, indexing, and aggregation pipelines.",
    icon: Database,
  },
  {
    title: "Automation (n8n)",
    description: "Workflow automation, API integrations, and task automation.",
    icon: Wrench,
  },
  {
    title: "Testing & Deployment",
    description: "API testing, production deployments, and cloud hosting setup.",
    icon: LifeBuoy,
  },
];

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          services.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index]);
            }, index * 100);
          });
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("services-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services-section" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-50/10 rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-block px-3 py-1 bg-emerald-100 border border-emerald-300 rounded-lg mb-4">
            <span className="text-emerald-700 text-xs font-semibold uppercase tracking-wider">Services</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">What I Offer</h2>

          <p className="text-slate-600 max-w-2xl mx-auto">
            Comprehensive services to build, secure, and scale your web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isCardVisible = visibleCards.includes(index);

            return (
              <div
                key={index}
                className={`transform transition-all duration-700 ${
                  isCardVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <div className="group relative h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-emerald-50/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative bg-white border-2 border-emerald-200 group-hover:border-emerald-400 rounded-xl p-6 h-full transition-all duration-300 hover:shadow-lg hover:shadow-emerald-100">
                    <div className="inline-flex p-3 bg-emerald-100 rounded-lg mb-4 group-hover:bg-emerald-200 transition-colors">
                      <Icon className="w-6 h-6 text-emerald-700" />
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-3">{service.title}</h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
