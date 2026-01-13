import { useEffect, useState } from "react";
import { Code2, Database, Shield, Zap, GitBranch, Cloud, Wrench, BarChart3 } from "lucide-react";

const skillCategories = [
  {
    title: "Backend Development",
    icon: Code2,
    color: "from-blue-500 to-blue-600",
    skills: ["Node.js", "Express.js", "REST APIs", "MVC Architecture", "Middleware", "Error Handling"],
  },
  {
    title: "Database & Data",
    icon: Database,
    color: "from-emerald-500 to-emerald-600",
    skills: ["MongoDB", "Schema Design", "Aggregation Pipelines", "Query Optimization", "Indexing", "Data Modeling"],
  },
  {
    title: "Security & Auth",
    icon: Shield,
    color: "from-red-500 to-red-600",
    skills: ["JWT Authentication", "RBAC", "Password Hashing", "Input Validation", "CORS", "Rate Limiting"],
  },
  {
    title: "Performance",
    icon: Zap,
    color: "from-yellow-500 to-yellow-600",
    skills: ["Query Optimization", "Caching", "API Response Time", "Load Testing", "Monitoring", "Logging"],
  },
  {
    title: "DevOps & Deployment",
    icon: Cloud,
    color: "from-purple-500 to-purple-600",
    skills: ["Vercel", "Render", "Heroku", "Cloud Hosting", "CI/CD Basics", "Environment Config"],
  },
  {
    title: "Tools & Workflow",
    icon: Wrench,
    color: "from-orange-500 to-orange-600",
    skills: ["Git & GitHub", "Postman", "Swagger", "VS Code", "n8n Automation", "Notion"],
  },
];

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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
    <section id="skills-section" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100/15 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-50/10 rounded-full blur-3xl animate-pulse" />

      <div className="container max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 border border-emerald-300 rounded-full mb-4 animate-bounce-in">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
            <span className="text-emerald-700 text-sm font-semibold">MY EXPERTISE</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 animate-slide-left">
            Technical Skills & Proficiencies
          </h2>

          <p className="text-slate-600 max-w-2xl mx-auto animate-slide-right">
            A comprehensive toolkit developed through professional experience and continuous learning in modern backend development
          </p>
        </div>

        {/* Skills grid */}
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
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="group relative h-full">
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} rounded-2xl blur-xl transition-all duration-300 ${
                    hoveredCard === index ? "opacity-30" : "opacity-0"
                  }`} />

                  <div className="relative bg-white border-2 border-slate-200 group-hover:border-emerald-400 rounded-2xl p-6 h-full transition-all duration-300 hover:shadow-xl hover:shadow-emerald-100/50 hover:scale-105 cursor-pointer">
                    {/* Header with icon */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 bg-gradient-to-br ${category.color} rounded-lg group-hover:scale-110 group-hover:rotate-12 transition-all`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded animate-bounce-in">
                        {category.skills.length} Skills
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-slate-900 mb-4 group-hover:text-emerald-700 transition-colors">{category.title}</h3>

                    {/* Skills list */}
                    <div className="space-y-2">
                      {category.skills.map((skill, skillIndex) => (
                        <div
                          key={skillIndex}
                          className="flex items-center gap-2 text-sm text-slate-600 group/skill animate-slide-left"
                          style={{ animationDelay: `${skillIndex * 50}ms` }}
                        >
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 group-hover/skill:scale-150 group-hover/skill:animate-pulse transition-all" />
                          <span className="group-hover/skill:text-slate-900 group-hover/skill:font-medium transition-all">{skill}</span>
                        </div>
                      ))}
                    </div>

                    {/* Progress bar */}
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-slate-600">Proficiency</span>
                        <span className="text-xs font-bold text-emerald-600">Expert</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 w-full rounded-full group-hover:animate-pulse" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Proficiency summary */}
        <div
          className={`mt-16 p-8 bg-gradient-to-r from-emerald-50 to-slate-50 border-2 border-emerald-200 rounded-2xl transform transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          } hover:border-emerald-400 hover:shadow-lg hover:scale-105 cursor-pointer`}
        >
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { value: "100+", label: "APIs Developed", delay: 0 },
              { value: "30%", label: "Performance Improvement", delay: 100 },
              { value: "6", label: "Skill Categories", delay: 200 },
              { value: "1+", label: "Years Experience", delay: 300 }
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center group animate-bounce-in"
                style={{ animationDelay: `${stat.delay}ms` }}
              >
                <div className="text-3xl font-bold text-emerald-600 group-hover:text-emerald-700 group-hover:scale-110 transition-all">
                  {stat.value}
                </div>
                <p className="text-slate-600 text-sm group-hover:text-slate-900 transition-colors">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
