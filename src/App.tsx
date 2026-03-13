import React, { useState, useEffect, useRef, useMemo } from "react";
import { Menu, X, ChevronDown, ExternalLink } from "lucide-react";

interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  className?: string;
  style?: React.CSSProperties;
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  animateBy = "words",
  direction = "top",
  className = "",
  style,
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const segments = useMemo(() => {
    return animateBy === "words" ? text.split(" ") : text.split("");
  }, [text, animateBy]);

  return (
    <p ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {segments.map((segment, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            filter: inView ? "blur(0px)" : "blur(10px)",
            opacity: inView ? 1 : 0,
            transform: inView
              ? "translateY(0)"
              : `translateY(${direction === "top" ? "-20px" : "20px"})`,
            transition: `all 0.5s ease-out ${i * delay}ms`,
          }}
        >
          {segment}
          {animateBy === "words" && i < segments.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
};

interface Project {
  name: string;
  description: string;
  image: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    name: "InsureFlow",
    description:
      "A modern digital platform designed for insurance workflow management and client interaction.",
    image:
      "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "https://insureflow.co.za",
  },
  {
    name: "Orion Cyber",
    description:
      "A cybersecurity company website showcasing services, security solutions, and digital protection offerings.",
    image:
      "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "https://orion-cyber.netlify.app",
  },
  {
    name: "OneSA",
    description:
      "OneSA is a mobile application that promotes government transparency and citizen participation by allowing users to track government projects, budgets, and ministerial performance while reporting issues and engaging in public discussions.",
    image:
      "https://www.moneyweb.co.za/wp-content/uploads/2014/10/JIX_6518b-1024x683.jpg",
    liveUrl: "https://github.com/donnellnaidoo/orion-auditing",
  },
  {
    name: "Prospects",
    description:
      "Prospects is a platform that connects aspiring football players with scouts, agents, and teams by allowing players to showcase their skills, achievements, and videos to increase their chances of being discovered.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_hG6EsjnOPyGoAb5yjBcNPvG0F4fk5cLcfA&s",
    liveUrl: "https://github.com/donnellnaidoo/prospectsTechGunnerz",
  },
];

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const menuItems = [
    { label: "HOME", href: "#home", highlight: true },
    { label: "ABOUT", href: "#about" },
    { label: "PROJECTS", href: "#projects" },
    { label: "CONTACT", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div
      className="min-h-screen text-foreground transition-colors"
      style={{
        backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
        color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
      }}
    >
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
        <nav className="flex items-center justify-between max-w-screen-2xl mx-auto">
          <div className="relative">
            <button
              ref={buttonRef}
              type="button"
              className="p-2 transition-colors duration-300 z-50 text-neutral-500 hover:text-black dark:hover:text-white"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X
                  className="w-8 h-8 transition-colors duration-300"
                  strokeWidth={2}
                />
              ) : (
                <Menu
                  className="w-8 h-8 transition-colors duration-300"
                  strokeWidth={2}
                />
              )}
            </button>

            {isMenuOpen && (
              <div
                ref={menuRef}
                className="absolute top-full left-0 w-[200px] md:w-[240px] border-none shadow-2xl mt-2 ml-4 p-4 rounded-lg z-[100]"
                style={{
                  backgroundColor: isDark ? "hsl(0 0% 0%)" : "hsl(0 0% 98%)",
                }}
              >
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className="block text-lg md:text-xl font-bold tracking-tight py-1.5 px-2 cursor-pointer transition-colors duration-300 w-full text-left"
                    style={{
                      color: item.highlight
                        ? "#C3E41D"
                        : isDark
                          ? "hsl(0 0% 100%)"
                          : "hsl(0 0% 10%)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#C3E41D";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = item.highlight
                        ? "#C3E41D"
                        : isDark
                          ? "hsl(0 0% 100%)"
                          : "hsl(0 0% 10%)";
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div
            className="text-4xl"
            style={{
              color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
              fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
            }}
          >
            D
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="relative w-16 h-8 rounded-full hover:opacity-80 transition-opacity"
            style={{
              backgroundColor: isDark ? "hsl(0 0% 15%)" : "hsl(0 0% 90%)",
            }}
            aria-label="Toggle theme"
          >
            <div
              className="absolute top-1 left-1 w-6 h-6 rounded-full transition-transform duration-300"
              style={{
                backgroundColor: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                transform: isDark ? "translateX(2rem)" : "translateX(0)",
              }}
            />
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex flex-col">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4">
          <div className="relative text-center">
            <div>
              <BlurText
                text="DONNELL"
                delay={100}
                animateBy="letters"
                direction="top"
                className="font-bold text-[80px] sm:text-[120px] md:text-[160px] lg:text-[200px] leading-[0.75] tracking-tighter uppercase justify-center whitespace-nowrap"
                style={{
                  color: "#C3E41D",
                  fontFamily: "'Fira Code', monospace",
                }}
              />
            </div>
            <div>
              <BlurText
                text="NAIDOO"
                delay={100}
                animateBy="letters"
                direction="top"
                className="font-bold text-[80px] sm:text-[120px] md:text-[160px] lg:text-[200px] leading-[0.75] tracking-tighter uppercase justify-center whitespace-nowrap"
                style={{
                  color: "#C3E41D",
                  fontFamily: "'Fira Code', monospace",
                }}
              />
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-[65px] h-[110px] sm:w-[90px] sm:h-[152px] md:w-[110px] md:h-[185px] lg:w-[129px] lg:h-[218px] rounded-full overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-110 cursor-pointer">
                <img
                  src="https://i.ibb.co/3y3VRPds/Tezza-7615.jpg"
                  alt="Donnell Naidoo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-28 sm:bottom-32 md:bottom-36 lg:bottom-40 xl:bottom-44 left-1/2 -translate-x-1/2 w-full px-6">
          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={() => scrollToSection("#projects")}
              className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: "#C3E41D",
                color: "hsl(0 0% 0%)",
              }}
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection("#contact")}
              className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: isDark ? "hsl(0 0% 15%)" : "hsl(0 0% 90%)",
                color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
              }}
            >
              Contact Me
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection("#about")}
          className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 transition-colors duration-300"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-5 h-5 md:w-8 md:h-8 text-neutral-500 hover:text-black dark:hover:text-white transition-colors duration-300" />
        </button>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex items-center justify-center px-6 py-20"
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-5xl md:text-7xl font-bold mb-12 text-center"
            style={{ color: "#C3E41D", fontFamily: "'Fira Code', monospace" }}
          >
            About
          </h2>
          <div className="space-y-6 text-lg md:text-xl leading-relaxed">
            <p style={{ color: isDark ? "hsl(0 0% 80%)" : "hsl(0 0% 30%)" }}>
              Donnell Naidoo is a Full-Stack Developer who specializes in
              building modern web applications and digital platforms. He works
              across both front-end and back-end technologies, focusing on
              performance, scalability, and clean development practices.
            </p>
            <p style={{ color: isDark ? "hsl(0 0% 80%)" : "hsl(0 0% 30%)" }}>
              His work involves developing business websites, digital platforms,
              and technical solutions that help organizations operate more
              efficiently online.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex items-center justify-center px-6 py-20"
      >
        <div className="max-w-7xl mx-auto w-full">
          <h2
            className="text-5xl md:text-7xl font-bold mb-16 text-center"
            style={{ color: "#C3E41D", fontFamily: "'Fira Code', monospace" }}
          >
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.name}
                onClick={() =>
                  window.open(project.liveUrl, "_blank", "noopener,noreferrer")
                }
                className="group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: isDark ? "hsl(0 0% 10%)" : "hsl(0 0% 95%)",
                }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ color: "#C3E41D" }}
                  >
                    {project.name}
                  </h3>
                  <p
                    style={{
                      color: isDark ? "hsl(0 0% 70%)" : "hsl(0 0% 40%)",
                    }}
                  >
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center px-6 py-20"
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2
            className="text-5xl md:text-7xl font-bold mb-12 text-center"
            style={{ color: "#C3E41D", fontFamily: "'Fira Code', monospace" }}
          >
            Contact
          </h2>
          <p
            className="text-lg md:text-xl mb-8 text-center"
            style={{ color: isDark ? "hsl(0 0% 80%)" : "hsl(0 0% 30%)" }}
          >
            Let's work together on your next project
          </p>

          <form
            action="https://formsubmit.co/donnellnaidoo6@gmail.com"
            method="POST"
            className="space-y-5"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Contact Submission"
            />
            <input type="hidden" name="_captcha" value="false" />

            <div>
              <label htmlFor="name" className="sr-only">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full rounded-lg px-4 py-3 outline-none border transition-colors duration-300"
                style={{
                  backgroundColor: isDark ? "hsl(0 0% 8%)" : "hsl(0 0% 100%)",
                  color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                  borderColor: isDark ? "hsl(0 0% 20%)" : "hsl(0 0% 85%)",
                }}
              />
            </div>

            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Your email"
                className="w-full rounded-lg px-4 py-3 outline-none border transition-colors duration-300"
                style={{
                  backgroundColor: isDark ? "hsl(0 0% 8%)" : "hsl(0 0% 100%)",
                  color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                  borderColor: isDark ? "hsl(0 0% 20%)" : "hsl(0 0% 85%)",
                }}
              />
            </div>

            <div>
              <label htmlFor="message" className="sr-only">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                placeholder="Tell me about your project"
                className="w-full rounded-lg px-4 py-3 outline-none border transition-colors duration-300 resize-none"
                style={{
                  backgroundColor: isDark ? "hsl(0 0% 8%)" : "hsl(0 0% 100%)",
                  color: isDark ? "hsl(0 0% 100%)" : "hsl(0 0% 10%)",
                  borderColor: isDark ? "hsl(0 0% 20%)" : "hsl(0 0% 85%)",
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: "#C3E41D",
                color: "hsl(0 0% 0%)",
              }}
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
