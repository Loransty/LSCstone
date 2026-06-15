import React, { useEffect, useState, useRef } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 100) {
        // "появляется сверху при скролле вниз на 100px, исчезает при скролле вверх"
        if (currentScrollY > lastScrollY.current) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      } else {
        setIsVisible(false);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "diagnosis", name: "Диагноз" },
    { id: "strategy", name: "Стратегия" },
    { id: "formats", name: "Форматы" },
    { id: "pricing", name: "Тарифы" },
    { id: "process", name: "Процесс" },
    { id: "cta", name: "Контакт" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 64; // height of header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 h-16 bg-brand-black/92 border-b border-brand-charcoal backdrop-blur-md transition-all duration-300 ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        {/* Left Side: SLC x SMM */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "hero")}
          className="font-serif text-xl font-semibold tracking-wider text-brand-gold hover:text-brand-goldlight transition-colors duration-300"
        >
          SLC <span className="font-sans text-sm text-brand-warmgray font-light mx-1">×</span> SMM
        </a>

        {/* Right Side: Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="text-xs uppercase tracking-widest text-brand-warmgray hover:text-brand-gold transition-colors duration-300 font-medium"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#cta"
            onClick={(e) => handleLinkClick(e, "cta")}
            className="border border-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all duration-300 text-[10px] tracking-widest uppercase font-semibold px-4 py-1.5 rounded-none"
          >
            Обсудить
          </a>
        </nav>

        {/* Mobile Nav Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-brand-warmgray hover:text-brand-gold transition-colors duration-300"
          aria-label="Toggle Menu"
          id="toggle-mobile-menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-16 z-30 w-full bg-brand-black/98 border-t border-brand-charcoal backdrop-blur-lg transition-all duration-300 flex flex-col items-center justify-center space-y-8 md:hidden ${
          mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => handleLinkClick(e, link.id)}
            className="text-lg uppercase tracking-widest text-brand-warmgray hover:text-brand-gold transition-colors duration-300"
          >
            {link.name}
          </a>
        ))}
        <a
          href="#cta"
          onClick={(e) => handleLinkClick(e, "cta")}
          className="border border-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all duration-300 text-xs tracking-widest uppercase font-semibold px-8 py-2.5 rounded-none text-brand-gold"
        >
          Обсудить стратегию
        </a>
      </div>
    </header>
  );
}
