import { useEffect, useState } from "react";
import { Github, ExternalLink, Code2 } from "lucide-react";

const projects = [
  {
    title: "E-Commerce API Platform",
    description: "Enterprise-grade REST API for multi-vendor e-commerce platform with real-time inventory management, payment integration, and advanced analytics.",
    technologies: ["Node.js", "Express", "MongoDB", "JWT", "Stripe"],
    highlights: [
      "100+ API endpoints serving 10k+ daily requests",
      "30% performance improvement through query optimization",
      "Real-time inventory synchronization",
      "Advanced payment processing with Stripe"
    ],
    stats: { apis: "100+", users: "10k+", uptime: "99.9%" },
    github: "#",
    live: "#"
  },
  {
    title: "User Management System",
    description: "Comprehensive authentication and authorization system with role-based access control, JWT tokens, and secure password management for enterprise applications.",
    technologies: ["Node.js", "Express", "MongoDB", "JWT", "Bcrypt"],
    highlights: [
      "JWT-based authentication with refresh tokens",
      "Role-based access control (RBAC)",
      "Secure password hashing and validation",
      "Session management and logout handling"
    ],
    stats: { users: "50k+", endpoints: "25+", security: "Enterprise" },
    github: "#",
    live: "#"
  },
  {
    title: "Analytics Dashboard API",
    description: "Real-time analytics backend providing comprehensive data insights, aggregations, and reporting capabilities for business intelligence platforms.",
    technologies: ["Node.js", "MongoDB", "Aggregation", "Redis", "Charts"],
    highlights: [
      "Real-time data aggregation and processing",
      "Complex MongoDB aggregation pipelines",
      "Redis caching for performance",
      "Advanced filtering and reporting"
    ],
    stats: { queries: "1M+/day", latency: "<100ms", cache: "95%" },
    github: "#",
    live: "#"
  }
];

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          projects.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index]);
            }, index * 150);
          });
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("projects-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects-section" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-50/10 rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-100 to-emerald-50 border border-emerald-300 rounded-full mb-4 shadow-lg">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
            <span className="text-emerald-700 text-sm font-bold uppercase tracking-wider">Featured Projects</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4">Production-Ready Solutions</h2>

          <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
            Showcase of enterprise-grade backend systems and full-stack applications built with modern technologies
          </p>
        </div>

        {/* Projects grid */}
        <div className="space-y-8">
          {projects.map((project, index) => {
            const isCardVisible = visibleCards.includes(index);

            return (
              <div
                key={index}
                className={`transform transition-all duration-700 ${
                  isCardVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-emerald-50/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative bg-white border-2 border-slate-200 group-hover:border-emerald-400 rounded-2xl p-8 md:p-10 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-100/50">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                      <div className="flex-1">
                        <h3 className="text-3xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-lg text-slate-600 leading-relaxed mb-4">{project.description}</p>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-full border border-emerald-300 hover:bg-emerald-200 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4 min-w-fit">
                        {Object.entries(project.stats).map(([key, value]) => (
                          <div key={key} className="text-center p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                            <div className="text-sm font-semibold text-slate-600 capitalize">{key}</div>
                            <div className="text-lg font-bold text-emerald-700 mt-1">{String(value)}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="mb-6 pb-6 border-t border-slate-200">
                      <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Code2 className="w-5 h-5 text-emerald-600" />
                        Key Achievements
                      </h4>
                      <ul className="grid md:grid-cols-2 gap-3">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-3 text-slate-600">
                            <span className="w-2 h-2 bg-emerald-600 rounded-full mt-2 flex-shrink-0" />
                            <span className="font-medium">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA Links */}
                    <div className="flex flex-wrap gap-4">
                      <a
                        href={project.github}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg transition-all hover:shadow-lg group/btn"
                      >
                        <Github className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                        View Code
                      </a>
                      <a
                        href={project.live}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold rounded-lg transition-all hover:shadow-lg group/btn"
                      >
                        <ExternalLink className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div
          className={`mt-16 p-10 bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-2xl text-center text-white transform transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h3 className="text-3xl font-bold mb-3">Want to See More?</h3>
          <p className="mb-6 text-lg opacity-90 max-w-2xl mx-auto">
            I have built 100+ production APIs and full-stack applications. Let's discuss how I can help your project succeed.
          </p>
          <a
            href="mailto:wahidali3150@gmail.com"
            className="inline-block px-8 py-3 bg-white hover:bg-slate-100 text-emerald-700 font-bold rounded-lg transition-all hover:shadow-lg"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
