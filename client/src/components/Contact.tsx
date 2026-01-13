import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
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

    const element = document.getElementById("contact-section");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "wahidali3150@gmail.com",
      href: "mailto:wahidali3150@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+92 315 0960131",
      href: "tel:+923150960131",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Peshawar, Pakistan",
      href: "#",
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/wahidanon",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/wahid3150",
    },
  ];

  return (
    <section id="contact-section" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-emerald-50/15 rounded-full blur-3xl" />

      <div className="container max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-block px-3 py-1 bg-emerald-100 border border-emerald-300 rounded-lg mb-4">
            <span className="text-emerald-700 text-xs font-semibold uppercase tracking-wider">Get in Touch</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Let's Build Something Great</h2>

          <p className="text-slate-600 max-w-2xl mx-auto">
            Ready to discuss your next project? I'm always open to new opportunities and collaborations.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className={`transform transition-all duration-700 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="group relative h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-emerald-50/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <a
                    href={info.href}
                    className="relative bg-white border-2 border-emerald-200 group-hover:border-emerald-400 rounded-xl p-6 h-full transition-all duration-300 hover:shadow-lg hover:shadow-emerald-100 flex flex-col items-center text-center block"
                  >
                    <div className="p-3 bg-emerald-100 rounded-lg mb-4 group-hover:bg-emerald-200 transition-colors">
                      <Icon className="w-6 h-6 text-emerald-700" />
                    </div>

                    <h3 className="text-sm font-semibold text-slate-600 mb-2">{info.label}</h3>
                    <p className="text-slate-900 font-semibold group-hover:text-emerald-700 transition-colors">{info.value}</p>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Social Links */}
        <div
          className={`flex justify-center gap-4 transform transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {socialLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-emerald-50/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <Button
                  variant="outline"
                  size="lg"
                  className="relative border-emerald-300 hover:bg-emerald-50 text-slate-900 group-hover:border-emerald-600 transition-all"
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {link.label}
                </Button>
              </a>
            );
          })}
        </div>

        {/* CTA Section */}
        <div
          className={`mt-16 pt-16 border-t border-emerald-200 text-center transform transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-slate-600 mb-6">
            Whether you need a new backend system, API optimization, or a complete MERN stack application, I'm here to help.
          </p>

          <Button
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
            onClick={() => {
              window.location.href = "mailto:wahidali3150@gmail.com";
            }}
          >
            Send Me an Email
          </Button>
        </div>
      </div>
    </section>
  );
}
