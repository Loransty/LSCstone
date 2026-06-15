import React, { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCtaClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const diagnosisSection = document.getElementById("diagnosis");
    if (diagnosisSection) {
      const headerOffset = 64;
      const elementPosition = diagnosisSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex h-screen min-h-[650px] w-full items-center justify-start overflow-hidden bg-brand-black px-6 md:px-12"
    >
      {/* Background Marble image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=1920&q=80')`,
          transform: `translate3d(0, ${scrollY * 0.2}px, 0) scale(1.05)`,
        }}
      />
      {/* Gradients overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/95 to-brand-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/30" />

      {/* Hero content containment */}
      <div className="relative mx-auto w-full max-w-7xl z-10 flex flex-col items-start justify-center pt-16">
        
        {/* Eyebrow badge */}
        <p className="animate-fade-in text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase mb-6">
          КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ
        </p>

        {/* Main large heading */}
        <h1 className="font-serif text-6xl sm:text-8xl md:text-[110px] lg:text-[120px] font-bold leading-none tracking-tight text-white mb-2 select-none">
          <span className="block opacity-90">INDUSTRIAL</span>
          <span className="block tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-brand-warmgray to-brand-gold">LUXURY</span>
        </h1>

        {/* Animated dynamic Gold Line */}
        <div className="w-full max-w-md sm:max-w-lg mb-8 h-8 flex items-center justify-start">
          <svg className="w-full h-2" viewBox="0 0 500 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 4H500"
              stroke="#B8985A"
              strokeWidth="2"
              strokeLinecap="round"
              className="draw-line"
            />
          </svg>
        </div>

        {/* Italic secondary header */}
        <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-brand-warmgray mb-4 drop-shadow">
          «Энциклопедия каменных решений»
        </p>

        {/* Description */}
        <p className="font-sans text-sm sm:text-base md:text-lg text-brand-warmgray/80 max-w-lg mb-10 tracking-wide leading-relaxed">
          SMM-сопровождение + Видеопродакшн для компании <strong className="text-white font-medium">SLC</strong>
        </p>

        {/* Action Button */}
        <button
          onClick={handleCtaClick}
          className="border border-brand-gold hover:bg-brand-gold text-brand-gold hover:text-brand-black transition-all duration-300 md:text-xs text-[10px] tracking-[0.2em] uppercase font-bold px-8 py-4.5 rounded-none"
          id="hero-cta-btn"
        >
          Увидеть стратегию →
        </button>
      </div>

      {/* Bottom right background "SLC" text with parallax */}
      <span
        className="absolute bottom-1/8 right-4 md:right-12 font-serif text-[120px] sm:text-[180px] md:text-[230px] font-bold select-none text-brand-gold opacity-[0.05] leading-none transition-transform pointer-events-none"
        style={{
          transform: `translate3d(${-scrollY * 0.15}px, 0, 0)`,
        }}
      >
        SLC
      </span>

      {/* Floating Animated scroll down arrow indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center space-y-2 pointer-events-none">
        <span className="text-[9px] tracking-[0.25em] uppercase text-brand-warmgray/60">Листайте вниз</span>
        <div className="animate-float rounded-full p-2 border border-brand-charcoal bg-brand-charcoal/30 backdrop-blur-sm">
          <ArrowDown className="text-brand-gold" size={16} />
        </div>
      </div>
    </section>
  );
}
