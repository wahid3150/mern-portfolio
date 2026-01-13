import { useEffect, useState } from "react";
import { Zap, Lock, Database, Wrench, Rocket, LifeBuoy, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Full Stack MERN Development",
    description: "End-to-end web application development using MongoDB, Express, React, and Node.js with modern best practices.",
    icon: Rocket,
    features: ["Complete MERN Stack", "Responsive Design", "Production Ready"],
  },
  {
    title: "Backend API Development",
    description: "Secure, scalable REST APIs with authentication, authorization, and performance optimization for your business needs.",
    icon: Zap,
    features: ["RESTful APIs", "High Performance", "Scalable Architecture"],
  },
  {
    title: "Authentication & Security",
    description: "JWT-based authentication, RBAC, data validation, and secure API design to protect your application.",
    icon: Lock,
    features: ["JWT Auth", "RBAC Systems", "Secure Middleware"],
  },
  {
    title: "Database Design & Optimization",
    description: "Efficient MongoDB schemas, indexing strategies, and aggregation pipelines for optimal performance.",
    icon: Database,
    features: ["Schema Design", "Query Optimization", "Performance Tuning"],
  },
  {
    title: "API Testing & Documentation",
    description: "Comprehensive API testing with Postman, Swagger documentation, and quality assurance for reliability.",
    icon: LifeBuoy,
    features: ["Postman Testing", "Swagger Docs", "Quality Assurance"],
  },
  {
    title: "Cloud Deployment & DevOps",
    description: "Production deployments on Vercel, Render, Heroku, and other cloud platforms with CI/CD setup.",
    icon: Wrench,
    features: ["Cloud Hosting", "CI/CD Pipeline", "Deployment Automation"],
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
    <section id="services-section" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-50/10 rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 border border-emerald-300 rounded-full mb-4">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
            <span className="text-emerald-700 text-sm font-semibold">WHAT I OFFER</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Services & Solutions</h2>

          <p className="text-slate-600 max-w-2xl mx-auto">
            Comprehensive backend development services to build, secure, and scale your web applications
          </p>
        </div>

        {/* Services grid */}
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
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-emerald-50/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative bg-white border-2 border-slate-200 group-hover:border-emerald-400 rounded-2xl p-6 h-full transition-all duration-300 hover:shadow-xl hover:shadow-emerald-100/50 flex flex-col">
                    {/* Icon */}
                    <div className="p-4 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-emerald-700" />
                    </div>

                    {/* Title and description */}
                    <h3 className="text-lg font-bold text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">{service.description}</p>

                    {/* Features */}
                    <div className="space-y-2 mb-4 pt-4 border-t border-slate-200">
                      {service.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center gap-2 text-xs text-slate-600">
                          <ArrowRight className="w-3 h-3 text-emerald-600" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <button className="w-full py-2 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold rounded-lg transition-colors text-sm group-hover:bg-emerald-600 group-hover:text-white">
                      Learn More
                    </button>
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
