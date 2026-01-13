import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNotification } from "@/contexts/NotificationContext";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const { addNotification } = useNotification();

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
      color: "from-red-500 to-red-600",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+92 315 0960131",
      href: "tel:+923150960131",
      color: "from-green-500 to-green-600",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Peshawar, Pakistan",
      href: "#",
      color: "from-blue-500 to-blue-600",
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/wahidanon",
      color: "from-blue-600 to-blue-700",
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/wahid3150",
      color: "from-slate-700 to-slate-900",
    },
  ];

  return (
    <section id="contact-section" className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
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
            <span className="text-emerald-700 text-sm font-semibold">GET IN TOUCH</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Let's Build Something Great</h2>

          <p className="text-slate-600 max-w-2xl mx-auto">
            Ready to discuss your next project? I'm always open to new opportunities, collaborations, and exciting challenges.
          </p>
        </div>

        {/* Contact methods grid */}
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
                <a
                  href={info.href}
                  className="group relative h-full block"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-emerald-50/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative bg-white border-2 border-slate-200 group-hover:border-emerald-400 rounded-2xl p-6 h-full transition-all duration-300 hover:shadow-xl hover:shadow-emerald-100/50 text-center">
                    <div className={`p-4 bg-gradient-to-br ${info.color} rounded-xl w-fit mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    <h3 className="text-sm font-semibold text-slate-600 mb-2">{info.label}</h3>
                    <p className="text-slate-900 font-bold group-hover:text-emerald-700 transition-colors">{info.value}</p>
                  </div>
                </a>
              </div>
            );
          })}
        </div>

        {/* Main CTA and social links */}
        <div
          className={`text-center transform transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-8">
            <Button
              size="lg"
              className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all group"
              onClick={() => {
                addNotification("Opening your email client...", "info", 2000);
                setTimeout(() => {
                  window.location.href = "mailto:wahidali3150@gmail.com";
                }, 500);
              }}
            >
              <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
              Send Me an Email
            </Button>
          </div>

          {/* Social links */}
          <div className="flex justify-center gap-4 mb-8">
            {socialLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative"
                  onClick={() => addNotification(`Opening ${link.label}...`, "info", 2000)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-emerald-50/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className={`relative p-3 bg-gradient-to-br ${link.color} rounded-lg text-white hover:shadow-lg transition-all group-hover:scale-110`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </a>
              );
            })}
          </div>

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-slate-300" />
            <span className="text-slate-500 text-sm">or</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-slate-300" />
          </div>

          {/* Quick response message */}
          <p className="text-slate-600 text-sm">
            💬 I typically respond within 24 hours. Let's discuss how I can help your project succeed!
          </p>
        </div>

        {/* CTA Section */}
        <div
          className={`mt-16 p-8 bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-2xl text-center text-white transform transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h3 className="text-2xl font-bold mb-3">Ready to Start Your Project?</h3>
          <p className="mb-6 opacity-90">
            Whether you need a new backend system, API optimization, or a complete MERN stack application, I'm here to help.
          </p>
          <Button
            size="lg"
            className="bg-white hover:bg-slate-100 text-emerald-700 font-semibold"
            onClick={() => {
              addNotification("Opening your email client...", "info", 2000);
              setTimeout(() => {
                window.location.href = "mailto:wahidali3150@gmail.com";
              }, 500);
            }}
          >
            Start a Conversation
          </Button>
        </div>
      </div>
    </section>
  );
}
