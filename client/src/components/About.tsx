import { useEffect, useState } from "react";

export default function About() {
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

    const element = document.getElementById("about-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about-section" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-emerald-50/15 rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Image */}
          <div
            className={`hidden md:block transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-6 bg-gradient-to-br from-emerald-200/20 to-emerald-100/10 rounded-2xl blur-2xl" />

              <div className="relative bg-white border-2 border-emerald-200 rounded-2xl overflow-hidden p-1 shadow-lg">
                <div
                  className="w-full aspect-square rounded-xl bg-gradient-to-br from-emerald-100/50 to-emerald-50/30 flex items-center justify-center"
                  style={{
                    backgroundImage: "url('/images/about-accent.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent rounded-xl" />
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white border-2 border-emerald-200 rounded-2xl backdrop-blur-md p-4 shadow-lg">
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-emerald-600">1+</div>
                  <div className="text-xs text-slate-600">Years of<br />Professional<br />Experience</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div
            className={`space-y-6 transform transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
            }`}
          >
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 bg-emerald-100 border border-emerald-300 rounded-lg">
                <span className="text-emerald-700 text-xs font-semibold uppercase tracking-wider">About Me</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                Backend Architect & Full-Stack Developer
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                I'm a MERN Stack Developer with a strong focus on backend architecture, API security, and scalable server-side development. With over 1 year of hands-on professional experience, I've built robust systems that power real business applications.
              </p>

              <p>
                My expertise spans RESTful API development, JWT-based authentication, role-based access control, and MongoDB schema design. I've implemented secure middleware, optimized database queries, and reduced API response times by up to 30% through strategic query optimization.
              </p>

              <p>
                I thrive in collaborative team environments, working closely with frontend developers to deliver complete MERN stack solutions. Beyond backend development, I bring complementary skills in API testing, automation workflows, and cloud deployments on platforms like Vercel, Render, and Heroku.
              </p>

              <p>
                My mission is to build reliable, secure, and maintainable web applications that solve real business problems and scale with growth.
              </p>
            </div>

            {/* Key highlights */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="space-y-2 p-4 bg-emerald-50 border border-emerald-200 rounded-lg hover:border-emerald-400 transition-colors">
                <div className="text-emerald-700 font-semibold text-sm">Backend Focus</div>
                <p className="text-xs text-slate-600">Node.js, Express, MongoDB expertise</p>
              </div>

              <div className="space-y-2 p-4 bg-emerald-50 border border-emerald-200 rounded-lg hover:border-emerald-400 transition-colors">
                <div className="text-emerald-700 font-semibold text-sm">Security First</div>
                <p className="text-xs text-slate-600">JWT, RBAC, secure middleware</p>
              </div>

              <div className="space-y-2 p-4 bg-emerald-50 border border-emerald-200 rounded-lg hover:border-emerald-400 transition-colors">
                <div className="text-emerald-700 font-semibold text-sm">Performance</div>
                <p className="text-xs text-slate-600">Query optimization & scaling</p>
              </div>

              <div className="space-y-2 p-4 bg-emerald-50 border border-emerald-200 rounded-lg hover:border-emerald-400 transition-colors">
                <div className="text-emerald-700 font-semibold text-sm">Team Player</div>
                <p className="text-xs text-slate-600">Collaborative development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
