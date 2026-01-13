import { useEffect, useState } from "react";
import { BookOpen, Calendar, GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Computer Science (BS)",
    institution: "Abdul Wali Khan University Mardan",
    period: "2020 – 2024",
    gpa: "3.5/4.0",
    details: "Comprehensive computer science education with focus on software development, database design, and system architecture. Completed coursework in data structures, algorithms, web development, and software engineering.",
    highlights: ["Data Structures", "Web Development", "Database Design", "Software Engineering"],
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
    <section id="education-section" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-50/10 rounded-full blur-3xl" />

      <div className="container max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section header */}
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 border border-emerald-300 rounded-full mb-4">
            <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" />
            <span className="text-emerald-700 text-sm font-semibold">ACADEMIC BACKGROUND</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Education</h2>

          <p className="text-slate-600 max-w-2xl mx-auto">
            Formal education combined with practical professional experience and continuous learning
          </p>
        </div>

        {/* Education cards */}
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className={`transform transition-all duration-700 ${
                isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
              }`}
            >
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-100/30 to-emerald-50/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative bg-white border-2 border-slate-200 group-hover:border-emerald-400 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-100/50">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-3 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl group-hover:scale-110 transition-transform">
                          <GraduationCap className="w-6 h-6 text-emerald-700" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-slate-900">{edu.degree}</h3>
                          <p className="text-lg text-emerald-700 font-semibold">{edu.institution}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="px-3 py-1 bg-emerald-100 text-emerald-700 font-bold rounded-lg text-center text-sm">
                        GPA: {edu.gpa}
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <p className="text-slate-600 leading-relaxed mb-6">{edu.details}</p>

                  {/* Highlights */}
                  <div className="pt-6 border-t border-slate-200">
                    <h4 className="text-sm font-bold text-slate-900 mb-3">Key Coursework:</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {edu.highlights.map((highlight, hIndex) => (
                        <div
                          key={hIndex}
                          className="px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-semibold text-emerald-700 text-center hover:bg-emerald-100 transition-colors"
                        >
                          {highlight}
                        </div>
                      ))}
                    </div>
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
