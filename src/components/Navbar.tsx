"use client";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { portfolioData } from "@/userData/portfolio-data";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { personal } = portfolioData;
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const [firstName, lastName] = personal.name.split(" ");

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      id="navbar"
      className="fixed top-0 left-0 w-full z-50 border-b border-border bg-background/85 px-4 py-3 backdrop-blur-xl transition-all duration-500 sm:px-6"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="flex min-w-0 items-center">
          <a href="#home" className="whitespace-nowrap text-xl font-black sm:text-2xl">
            <span className="text-primary">{firstName}</span>
            <span className="text-foreground">.{lastName}</span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative whitespace-nowrap text-sm font-semibold transition-colors duration-300 ${
                activeSection === item.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}

              <span
                className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-primary transition-all duration-300 ${
                  activeSection === item.id ? "w-full" : "w-0"
                }`}
              />
            </a>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2.5 rounded-xl bg-card border border-border hover:border-primary/50 transition-all cursor-pointer"
          >
            {!mounted || resolvedTheme === "light" ? (
              <Moon size={18} className="text-primary" />
            ) : (
              <Sun size={18} className="text-yellow-400" />
            )}
          </button>
        </div>

        <a href="#contact" className="hidden shrink-0 rounded-full bg-primary px-5 py-2.5 text-sm font-black text-white transition-opacity hover:opacity-90 lg:block xl:px-6">
          Get in Touch
        </a>

        {/* Mobile Action Controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:hidden">
          <button
            onClick={toggleTheme}
            className="rounded-xl border border-border bg-card p-2.5 transition-all"
            aria-label="Toggle theme"
          >
            {mounted && resolvedTheme === "dark" ? (
              <Sun size={18} className="text-yellow-400" />
            ) : (
              <Moon size={18} className="text-primary" />
            )}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-xl border border-border bg-card p-2.5 text-foreground transition-colors hover:border-primary/50"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="absolute left-0 top-full w-full border-b border-border bg-background/95 px-4 pb-5 pt-3 shadow-xl backdrop-blur-xl sm:px-6 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-11 items-center rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                  activeSection === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-card hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileOpen(false)} className="mt-2 flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-black text-primary-foreground transition-opacity hover:opacity-90">
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
