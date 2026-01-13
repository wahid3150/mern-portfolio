import { useEffect, useState } from "react";
import { Award } from "lucide-react";

const certifications = [
  {
    title: "MERN Stack Certification",
    issuer: "NAVTTC",
    description: "Comprehensive certification in MongoDB, Express, React, and Node.js stack development",
  },
  {
    title: "Full Stack Web Development",
    issuer: "NFTP",
    description: "Complete full-stack web development training and certification",
  },
  {
    title: "JavaScript Specialist",
    issuer: "Certiport",
    description: "Professional certification in JavaScript programming and best practices",
  },
  {
    title: "Prompt Engineering",
    issuer: "Coursera",
    description: "Advanced prompt engineering techniques for AI and language models",
  },
];

export default function Certifications() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          certifications.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, index]);
            }, index * 100);
          });
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("certifications-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="certifications-section" className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-accent/3 rounded-full blur-3xl" />

      <div className="container max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/30 rounded-lg mb-4">
            <span className="text-accent text-xs font-semibold uppercase tracking-wider">Credentials</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Certifications</h2>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional certifications validating expertise and continuous learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => {
            const isCardVisible = visibleCards.includes(index);

            return (
              <div
                key={index}
                className={`transform transition-all duration-700 ${
                  isCardVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <div className="group relative h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative bg-card/50 backdrop-blur-md border border-border/50 group-hover:border-accent/30 rounded-xl p-6 h-full transition-all duration-300 hover:shadow-lg hover:shadow-accent/10">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors flex-shrink-0">
                        <Award className="w-6 h-6 text-accent" />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-foreground mb-1">{cert.title}</h3>
                        <p className="text-sm text-accent font-semibold mb-2">{cert.issuer}</p>
                        <p className="text-sm text-muted-foreground">{cert.description}</p>
                      </div>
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
