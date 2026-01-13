import { useEffect, useState } from "react";
import { Code2, Database, Shield, Zap, GitBranch, Cloud } from "lucide-react";

const skillCategories = [
  {
    title: "Core MERN Stack",
    icon: Code2,
    skills: ["Node.js", "Express.js", "MongoDB", "React", "JavaScript (ES6+)", "HTML5, CSS3"],
  },
  {
    title: "Backend Expertise",
    icon: Shield,
    skills: [
      "REST API Development",
      "MVC Architecture",
      "JWT Authentication",
      "Role-Based Access Control",
      "Middleware",
      "Error Handling",
      "Rate Limiting",
      "API Integrations",
    ],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB Atlas", "Schema Design", "Aggregation Pipelines", "Query Optimization"],
  },
  {
    title: "Testing & Documentation",
    icon: Zap,
    skills: ["Postman", "Swagger", "API Testing", "Technical Documentation"],
  },
  {
    title: "DevOps & Deployment",
    icon: Cloud,
    skills: ["Vercel", "Render", "Heroku", "Hostinger", "GoDaddy", "CI/CD Basics"],
  },
  {
    title: "Tools & Automation",
    icon: GitBranch,
    skills: ["Git & GitHub", "Cursor", "Notion", "n8n", "API Workflows", "Task Automation"],
  },
];

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          skillCategories.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index]);
            }, index * 100);
          });
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("skills-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills-section" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-50/10 rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-block px-3 py-1 bg-emerald-100 border border-emerald-300 rounded-lg mb-4">
            <span className="text-emerald-700 text-xs font-semibold uppercase tracking-wider">Expertise</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Technical Skills</h2>

          <p className="text-slate-600 max-w-2xl mx-auto">
            A comprehensive toolkit built through professional experience and continuous learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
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

                    <h3 className="text-lg font-bold text-slate-900 mb-4">{category.title}</h3>

                    <div className="space-y-2">
                      {category.skills.map((skill, skillIndex) => (
                        <div
                          key={skillIndex}
                          className="flex items-start gap-2 text-sm text-slate-600 group/skill"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 group-hover/skill:scale-150 transition-transform" />
                          <span className="group-hover/skill:text-slate-900 transition-colors">{skill}</span>
                        </div>
                      ))}
                    </div>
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
