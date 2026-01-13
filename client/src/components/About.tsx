import { useEffect, useState } from "react";

/**
 * About Section Component
 * Design: Modern Minimalist with Depth
 * - Asymmetric layout with image on right
 * - Floating accent elements
 * - Smooth entrance animations
 * - Professional typography hierarchy
 */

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
    <section id="about-section" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background accent elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-accent/3 rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Image */}
          <div
            className={`hidden md:block transform transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="relative">
              {/* Floating card with image */}
              <div className="absolute -inset-6 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl blur-2xl" />

              <div className="relative bg-card/50 backdrop-blur-md border border-accent/20 rounded-2xl overflow-hidden p-1">
                <div
                  className="w-full aspect-square rounded-xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center"
                  style={{
                    backgroundImage: "url('/images/about-accent.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent rounded-xl" />
                </div>
              </div>

              {/* Floating accent element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 border border-accent/20 rounded-2xl backdrop-blur-md p-4 shadow-lg">
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold text-accent">1+</div>
                  <div className="text-xs text-muted-foreground">Years of<br />Professional<br />Experience</div>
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
              <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/30 rounded-lg">
                <span className="text-accent text-xs font-semibold uppercase tracking-wider">About Me</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Backend Architect & Full-Stack Developer
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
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
              <div className="space-y-2 p-4 bg-card/50 border border-border/50 rounded-lg hover:border-accent/30 transition-colors">
                <div className="text-accent font-semibold text-sm">Backend Focus</div>
                <p className="text-xs text-muted-foreground">Node.js, Express, MongoDB expertise</p>
              </div>

              <div className="space-y-2 p-4 bg-card/50 border border-border/50 rounded-lg hover:border-accent/30 transition-colors">
                <div className="text-accent font-semibold text-sm">Security First</div>
                <p className="text-xs text-muted-foreground">JWT, RBAC, secure middleware</p>
              </div>

              <div className="space-y-2 p-4 bg-card/50 border border-border/50 rounded-lg hover:border-accent/30 transition-colors">
                <div className="text-accent font-semibold text-sm">Performance</div>
                <p className="text-xs text-muted-foreground">Query optimization & scaling</p>
              </div>

              <div className="space-y-2 p-4 bg-card/50 border border-border/50 rounded-lg hover:border-accent/30 transition-colors">
                <div className="text-accent font-semibold text-sm">Team Player</div>
                <p className="text-xs text-muted-foreground">Collaborative development</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
