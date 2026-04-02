import { useState, useEffect, useRef } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { navItems } from "../data/Data";

function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  const menuRef = useRef(null); // for detecting outside clicks

  useEffect(() => {
    const handleScroll = () => {
      const isDesktop = window.innerWidth >= 768; // md
      const scrolled = window.scrollY > 50;

      // Only apply scroll bg logic on desktop
      if (isDesktop) {
        setIsScrolled(scrolled);
      } else {
        // On mobile, controlled entirely by menu state
        setIsScrolled(isMobileMenuOpen || scrolled);
      }

      // Track visible section
      const sections = document.querySelectorAll("section[id]");
      let currentSection = "#home";

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100; // offset for header
        const sectionHeight = section.offsetHeight;
        if (
          window.scrollY >= sectionTop &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          currentSection = `#${section.id}`;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll(); // Run initially

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isMobileMenuOpen]); // Re-run when menu toggles (important!)

  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-card/95 shadow-lg backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#home");
            }}
            className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-xl font-bold text-transparent"
          >
            {"<NG />"}
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex md:gap-5 lg:gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className={`transition-colors hover:-translate-y-1 ${
                  activeSection === item.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {item.name}
              </a>
            ))}

            <div className="flex items-center gap-8">
              <span className="h-6 w-px bg-slate-500" />
              <button className="flex items-center justify-center rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-primary/50">
                Download CV
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="text-foreground md:hidden"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? <LuX /> : <LuMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div ref={menuRef} className="animate-fade-in py-4 md:hidden">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className={`block py-2 transition-colors ${
                  activeSection === item.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {item.name}
              </a>
            ))}

            <div className="my-5 flex w-full flex-col gap-8">
              <span className="h-px bg-slate-500" />
              <button className="flex items-center justify-center rounded-md bg-primary py-3 font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-primary/50">
                Download CV
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
