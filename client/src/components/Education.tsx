import { useEffect, useState } from "react";
import { BookOpen, Calendar } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Computer Science (BS)",
    institution: "Abdul Wali Khan University Mardan",
    period: "2020 – 2024",
    details: "Comprehensive computer science education with focus on software development and system design",
  },
];

export default function Education() {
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

    const element = document.getElementById("education-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="education-section" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-50/10 rounded-full blur-3xl" />

      <div className="container max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-block px-3 py-1 bg-emerald-100 border border-emerald-300 rounded-lg mb-4">
            <span className="text-emerald-700 text-xs font-semibold uppercase tracking-wider">Education</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Academic Background</h2>

          <p className="text-slate-600 max-w-2xl mx-auto">
            Formal education combined with practical professional experience
          </p>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className={`transform transition-all duration-700 ${
                isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
              }`}
            >
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-100/30 to-emerald-50/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative bg-white border-2 border-emerald-200 group-hover:border-emerald-400 rounded-xl p-6 md:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-100">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-emerald-100 rounded-lg group-hover:bg-emerald-200 transition-colors">
                          <BookOpen className="w-5 h-5 text-emerald-700" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                          <p className="text-sm text-emerald-700 font-semibold">{edu.institution}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Calendar className="w-4 h-4 text-emerald-600" />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <p className="text-slate-600 mt-4 pt-4 border-t border-emerald-200">{edu.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
