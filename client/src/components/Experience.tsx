import { useEffect, useState } from "react";
import { Briefcase, MapPin, Calendar } from "lucide-react";

const experiences = [
  {
    company: "BitCoderLabs Pvt Ltd",
    position: "Backend Developer (Junior)",
    period: "Jan 2025 – Present",
    location: "Peshawar, Pakistan",
    highlights: [
      "Developed and maintained over 100+ RESTful APIs using Node.js and Express",
      "Implemented JWT-based authentication and Role-Based Access Control (RBAC)",
      "Followed MVC architecture to improve code maintainability and scalability",
      "Designed MongoDB schemas and optimized queries using indexes and aggregation pipelines",
      "Worked closely with frontend teams to deliver production-ready MERN applications",
    ],
  },
  {
    company: "WQsoftwares",
    position: "Backend Developer",
    period: "Oct 2024 – Jan 2025",
    location: "Peshawar, Pakistan",
    highlights: [
      "Developed 50+ RESTful APIs for multiple client projects",
      "Implemented secure authentication systems using JWT",
      "Designed MongoDB data models and optimized API performance",
      "Reduced response times by 30% through query optimization",
      "Improved overall application security and reliability",
    ],
  },
];

export default function Experience() {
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

    const element = document.getElementById("experience-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience-section" className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-accent/3 rounded-full blur-3xl" />

      <div className="container max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        <div
          className={`mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/30 rounded-lg mb-4">
            <span className="text-accent text-xs font-semibold uppercase tracking-wider">Experience</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Professional Journey</h2>

          <p className="text-muted-foreground max-w-2xl">
            Building production-ready applications and leading backend development initiatives
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`transform transition-all duration-700 ${
                isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-accent/5 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative bg-card/50 backdrop-blur-md border border-border/50 group-hover:border-accent/30 rounded-xl p-6 md:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 cursor-pointer">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                          <Briefcase className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-foreground">{exp.position}</h3>
                          <p className="text-sm text-accent font-semibold">{exp.company}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-accent/50" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-accent/50" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 mt-6 pt-6 border-t border-border/50">
                    {exp.highlights.map((highlight, hIndex) => (
                      <div key={hIndex} className="flex gap-3 text-sm text-muted-foreground group/item">
                        <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform" />
                        <span className="group-hover/item:text-foreground transition-colors">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
