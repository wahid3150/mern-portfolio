import { useEffect, useState } from "react";
import { Code2, Database, Shield, Zap, GitBranch, Cloud } from "lucide-react";

/**
 * Skills Section Component
 * Design: Modern Minimalist with Depth
 * - Grid-based skill categories
 * - Floating cards with hover effects
 * - Icon-based visual hierarchy
 * - Smooth stagger animations
 */

const skillCategories = [
  {
    title: "Core MERN Stack",
    icon: Code2,
    skills: ["Node.js", "Express.js", "MongoDB", "React", "JavaScript (ES6+)", "HTML5, CSS3"],
    color: "from-blue-500/20 to-blue-600/10",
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
    color: "from-purple-500/20 to-purple-600/10",
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB Atlas", "Schema Design", "Aggregation Pipelines", "Query Optimization"],
    color: "from-green-500/20 to-green-600/10",
  },
  {
    title: "Testing & Documentation",
    icon: Zap,
    skills: ["Postman", "Swagger", "API Testing", "Technical Documentation"],
    color: "from-orange-500/20 to-orange-600/10",
  },
  {
    title: "DevOps & Deployment",
    icon: Cloud,
    skills: ["Vercel", "Render", "Heroku", "Hostinger", "GoDaddy", "CI/CD Basics"],
    color: "from-cyan-500/20 to-cyan-600/10",
  },
  {
    title: "Tools & Automation",
    icon: GitBranch,
    skills: ["Git & GitHub", "Cursor", "Notion", "n8n", "API Workflows", "Task Automation"],
    color: "from-pink-500/20 to-pink-600/10",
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
    <section id="skills-section" className="py-20 md:py-32 bg-card/30 relative overflow-hidden">
      {/* Background accent elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/3 rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/30 rounded-lg mb-4">
            <span className="text-accent text-xs font-semibold uppercase tracking-wider">Expertise</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Technical Skills</h2>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit built through professional experience and continuous learning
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
              >
                <div className="group relative h-full">
                  {/* Floating background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.color} rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  {/* Card */}
                  <div className="relative bg-card/50 backdrop-blur-md border border-border/50 group-hover:border-accent/30 rounded-xl p-6 h-full transition-all duration-300 hover:shadow-lg hover:shadow-accent/10">
                    {/* Icon */}
                    <div className="inline-flex p-3 bg-accent/10 rounded-lg mb-4 group-hover:bg-accent/20 transition-colors">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-foreground mb-4">{category.title}</h3>

                    {/* Skills list */}
                    <div className="space-y-2">
                      {category.skills.map((skill, skillIndex) => (
                        <div
                          key={skillIndex}
                          className="flex items-start gap-2 text-sm text-muted-foreground group/skill"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 group-hover/skill:scale-150 transition-transform" />
                          <span className="group-hover/skill:text-foreground transition-colors">{skill}</span>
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
