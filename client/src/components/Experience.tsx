import { useEffect, useState } from "react";
import { Briefcase, MapPin, Calendar, ArrowUpRight, Trophy } from "lucide-react";

const experiences = [
  {
    company: "BitCoderLabs Pvt Ltd",
    position: "Backend Developer (Junior)",
    period: "Jan 2025 – Present",
    location: "Peshawar, Pakistan",
    type: "Full-time",
    highlights: [
      "Developed and maintained 100+ RESTful APIs using Node.js and Express, serving multiple client projects",
      "Implemented JWT-based authentication and Role-Based Access Control (RBAC) for secure API access",
      "Followed MVC architecture to improve code maintainability, scalability, and team collaboration",
      "Designed MongoDB schemas and optimized queries using indexes and aggregation pipelines, improving performance",
      "Worked closely with frontend teams to deliver production-ready MERN applications with seamless integration",
      "Reduced API response times by 30% through strategic query optimization and database indexing",
    ],
    achievements: ["100+ APIs Built", "30% Performance Gain", "Secure Auth Systems"],
  },
  {
    company: "WQsoftwares",
    position: "Backend Developer",
    period: "Oct 2024 – Jan 2025",
    location: "Peshawar, Pakistan",
    type: "Full-time",
    highlights: [
      "Developed 50+ RESTful APIs for multiple client projects using Node.js and Express",
      "Implemented secure authentication systems using JWT tokens and password hashing",
      "Designed MongoDB data models and optimized API performance through efficient queries",
      "Reduced response times by 30% through query optimization and caching strategies",
      "Improved overall application security and reliability through best practices implementation",
      "Collaborated with team members to deliver high-quality, production-ready backend systems",
    ],
    achievements: ["50+ APIs Delivered", "Secure Systems", "Performance Optimized"],
  },
];

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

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
    <section id="experience-section" className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-emerald-50/15 rounded-full blur-3xl animate-pulse" />

      <div className="container max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 border border-emerald-300 rounded-full mb-4 animate-bounce-in">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
            <span className="text-emerald-700 text-sm font-semibold">PROFESSIONAL JOURNEY</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 animate-slide-left">Work Experience</h2>

          <p className="text-slate-600 max-w-2xl animate-slide-right">
            Building production-ready applications and leading backend development initiatives at innovative tech companies
          </p>
        </div>

        {/* Experience timeline */}
        <div className="space-y-6 relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 to-emerald-300 hidden md:block animate-pulse" />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`transform transition-all duration-700 ${
                isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
            >
              <div className="group relative md:pl-32 cursor-pointer">
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 w-16 h-16 hidden md:flex items-center justify-center">
                  <div className="absolute inset-0 bg-emerald-100 rounded-full group-hover:bg-emerald-200 group-hover:scale-125 transition-all animate-bounce-in" />
                  <Briefcase className="w-7 h-7 text-emerald-700 relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-all" />
                </div>

                {/* Card */}
                <div className="bg-white border-2 border-slate-200 group-hover:border-emerald-400 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-100/50 hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-emerald-50 group-hover:to-white">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-2xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors animate-slide-left">{exp.position}</h3>
                        <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full animate-bounce-in">
                          {exp.type}
                        </span>
                      </div>
                      <p className="text-lg text-emerald-700 font-semibold group-hover:text-emerald-800 transition-colors">{exp.company}</p>
                    </div>

                    <div className="flex flex-col gap-2 text-sm text-slate-600 animate-slide-right">
                      <div className="flex items-center gap-2 group-hover:text-emerald-700 transition-colors">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 group-hover:text-emerald-700 transition-colors">
                        <MapPin className="w-4 h-4 text-emerald-600" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements badges */}
                  <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b border-slate-200">
                    {exp.achievements.map((achievement, aIndex) => (
                      <div
                        key={aIndex}
                        className="flex items-center gap-1 px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-semibold text-emerald-700 animate-bounce-in hover:scale-110 transition-all cursor-pointer"
                        style={{ animationDelay: `${aIndex * 50}ms` }}
                      >
                        <Trophy className="w-3 h-3" />
                        {achievement}
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div className={`space-y-3 overflow-hidden transition-all duration-300 ${
                    expandedIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0 md:max-h-96 md:opacity-100"
                  }`}>
                    {exp.highlights.map((highlight, hIndex) => (
                      <div
                        key={hIndex}
                        className="flex gap-3 text-sm text-slate-600 group/item animate-slide-left"
                        style={{ animationDelay: `${hIndex * 50}ms` }}
                      >
                        <ArrowUpRight className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5 group-hover/item:translate-x-1 group-hover/item:-translate-y-1 transition-transform" />
                        <span className="group-hover/item:text-slate-900 transition-colors">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Expand indicator for mobile */}
                  <div className="md:hidden mt-4 pt-4 border-t border-slate-200 text-center">
                    <span className="text-xs font-semibold text-emerald-600 group-hover:text-emerald-700 transition-colors">
                      {expandedIndex === index ? "Show Less" : "Show More"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`mt-16 p-8 bg-gradient-to-r from-emerald-50 to-blue-50 border-2 border-emerald-200 rounded-2xl text-center transform transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          } hover:border-emerald-400 hover:shadow-lg hover:scale-105 cursor-pointer group`}
        >
          <p className="text-slate-600 mb-4 group-hover:text-slate-900 transition-colors">
            Looking for a dedicated backend developer to join your team?
          </p>
          <a
            href="mailto:wahidali3150@gmail.com"
            className="inline-block px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:scale-105 active:scale-95"
          >
            Let's Work Together
          </a>
        </div>
      </div>
    </section>
  );
}
