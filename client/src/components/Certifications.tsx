import { useEffect, useState } from "react";
import { Award, CheckCircle2, Calendar } from "lucide-react";

const certifications = [
  {
    title: "MERN Stack Certification",
    issuer: "NAVTTC",
    year: "2024",
    description: "Comprehensive certification in MongoDB, Express, React, and Node.js stack development with hands-on projects",
    status: "Verified",
  },
  {
    title: "Full Stack Web Development",
    issuer: "NFTP",
    year: "2024",
    description: "Complete full-stack web development training covering frontend, backend, and database technologies",
    status: "Verified",
  },
  {
    title: "JavaScript Specialist",
    issuer: "Certiport",
    year: "2023",
    description: "Professional certification in JavaScript programming, ES6+, and modern JavaScript best practices",
    status: "Verified",
  },
  {
    title: "Prompt Engineering",
    issuer: "Coursera",
    year: "2024",
    description: "Advanced prompt engineering techniques for AI and language models, practical applications and best practices",
    status: "Verified",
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
    <section id="certifications-section" className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-emerald-50/15 rounded-full blur-3xl" />

      <div className="container max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 border border-emerald-300 rounded-full mb-4">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
            <span className="text-emerald-700 text-sm font-semibold">CREDENTIALS</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Certifications & Credentials</h2>

          <p className="text-slate-600 max-w-2xl mx-auto">
            Professional certifications validating expertise and commitment to continuous learning
          </p>
        </div>

        {/* Certifications grid */}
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
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-emerald-50/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative bg-white border-2 border-slate-200 group-hover:border-emerald-400 rounded-2xl p-6 h-full transition-all duration-300 hover:shadow-xl hover:shadow-emerald-100/50">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl group-hover:scale-110 transition-transform">
                        <Award className="w-6 h-6 text-emerald-700" />
                      </div>
                      <div className="flex items-center gap-1 px-3 py-1 bg-green-100 rounded-full">
                        <CheckCircle2 className="w-4 h-4 text-green-700" />
                        <span className="text-xs font-bold text-green-700">{cert.status}</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 mb-1">{cert.title}</h3>
                    <p className="text-sm text-emerald-700 font-semibold mb-3">{cert.issuer}</p>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{cert.description}</p>

                    <div className="flex items-center gap-2 text-xs text-slate-500 pt-4 border-t border-slate-200">
                      <Calendar className="w-4 h-4" />
                      <span>Issued in {cert.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Continuous learning note */}
        <div
          className={`mt-12 p-6 bg-gradient-to-r from-blue-50 to-emerald-50 border-2 border-blue-200 rounded-2xl text-center transform transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-slate-700 font-semibold">
            🎓 Committed to continuous learning and staying updated with the latest technologies and industry best practices
          </p>
        </div>
      </div>
    </section>
  );
}
