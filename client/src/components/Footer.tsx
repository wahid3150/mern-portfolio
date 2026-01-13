import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-emerald-600/30 py-12 md:py-16">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">WA</span>
              </div>
              <span className="font-bold text-white">Wahid Ali</span>
            </div>
            <p className="text-sm text-slate-400">
              MERN Stack Developer specializing in backend architecture and scalable web applications.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#about-section" className="hover:text-emerald-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#skills-section" className="hover:text-emerald-400 transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#experience-section" className="hover:text-emerald-400 transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#contact-section" className="hover:text-emerald-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/in/wahidanon"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-emerald-600/20 hover:bg-emerald-600/40 rounded-lg text-emerald-400 hover:text-emerald-300 transition-all duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/wahid3150"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-emerald-600/20 hover:bg-emerald-600/40 rounded-lg text-emerald-400 hover:text-emerald-300 transition-all duration-200"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:wahidali3150@gmail.com"
                className="p-2 bg-emerald-600/20 hover:bg-emerald-600/40 rounded-lg text-emerald-400 hover:text-emerald-300 transition-all duration-200"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <p className="text-center text-sm text-slate-400">
            © {currentYear} Wahid Ali. All rights reserved. Built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
