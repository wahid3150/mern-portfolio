import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "About", href: "#about-section" },
    { label: "Skills", href: "#skills-section" },
    { label: "Experience", href: "#experience-section" },
    { label: "Services", href: "#services-section" },
  ];

  const socialLinks = [
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/wahidanon", color: "hover:text-blue-600" },
    { icon: Github, label: "GitHub", href: "https://github.com/wahid3150", color: "hover:text-slate-900" },
    { icon: Mail, label: "Email", href: "mailto:wahidali3150@gmail.com", color: "hover:text-red-600" },
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800 py-16 md:py-20">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">WA</span>
              </div>
              <div>
                <div className="font-bold text-white text-lg">Wahid Ali</div>
                <div className="text-xs text-emerald-400 font-semibold">MERN Developer</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Building enterprise-grade full-stack applications with a focus on backend architecture and scalable solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-lg">Navigation</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-emerald-500 rounded-full group-hover:scale-150 transition-transform" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-lg">Services</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="hover:text-emerald-400 transition-colors cursor-pointer">Full-Stack MERN Development</li>
              <li className="hover:text-emerald-400 transition-colors cursor-pointer">Backend API Architecture</li>
              <li className="hover:text-emerald-400 transition-colors cursor-pointer">Database Optimization</li>
              <li className="hover:text-emerald-400 transition-colors cursor-pointer">Cloud Deployment</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-bold text-white text-lg">Contact</h4>
            <div className="space-y-3">
              <a
                href="mailto:wahidali3150@gmail.com"
                className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors group"
              >
                <Mail className="w-4 h-4" />
                <span>wahidali3150@gmail.com</span>
              </a>
              <a
                href="tel:+923150960131"
                className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors group"
              >
                <span>+92 315 0960131</span>
              </a>
              <div className="flex items-center gap-2 text-slate-400">
                <span>Peshawar, Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-12" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-400 text-sm text-center md:text-left">
            © {currentYear} Wahid Ali. All rights reserved. Built with React, TypeScript, and Tailwind CSS.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 bg-slate-800 hover:bg-emerald-600 rounded-lg text-slate-400 ${link.color} transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20 group`}
                  title={link.label}
                >
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Scroll to top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 p-3 bg-gradient-to-br from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white rounded-full shadow-lg hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-110 group"
          title="Scroll to top"
        >
          <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
