import { useEffect, useRef } from "react";

interface CompetitorData {
  name: string;
  problem: string;
  number: string;
}

export function Diagnosis() {
  const containerRef = useRef<HTMLDivElement>(null);

  const competitors: CompetitorData[] = [
    { name: "Antolini", problem: "Мёртвый 3D-глянец без души и живой эстетики.", number: "01" },
    { name: "Артём Дозоров", problem: "Блогерский хаос, отсутствует премиальное позиционирование бренда.", number: "02" },
    { name: "Andrey Dibrova", problem: "Статус есть — но весь визуал выглядит как репортажи со стройки.", number: "03" },
    { name: "Five Stone", problem: "Холодный пустой музей без динамики и вовлечения аудитории.", number: "04" },
    { name: "Bistone", problem: "Устаревший «визуальный винегрет» без единой стилистики.", number: "05" },
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // Direct mouse wheel scroll to horizontal on desktop (screen width >= 1024px)
      if (window.innerWidth >= 1024) {
        // Evaluate if container can be scrolled further
        const isScrollable = 
          (e.deltaY > 0 && container.scrollLeft < container.scrollWidth - container.clientWidth) ||
          (e.deltaY < 0 && container.scrollLeft > 0);
          
        if (isScrollable) {
          e.preventDefault();
          container.scrollLeft += e.deltaY * 1.2;
        }
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="diagnosis"
      className="relative w-full bg-brand-offwhite text-brand-black py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow Label */}
        <p className="reveal-on-scroll reveal-init text-[10px] md:text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase mb-3">
          АНАЛИЗ КОНКУРЕНТНОЙ СРЕДЫ
        </p>

        {/* Section Heading */}
        <h2 className="reveal-on-scroll reveal-init font-serif text-3xl sm:text-5xl md:text-6xl font-bold text-brand-black tracking-tight leading-tight max-w-4xl mb-4">
          Конкуренты продают камень. <br className="hidden md:inline" />
          Мы будем продавать доверие.
        </h2>

        {/* Section Subheading */}
        <p className="reveal-on-scroll reveal-init text-sm md:text-base text-brand-mid-gray uppercase tracking-wider font-medium mb-16 max-w-xl">
          Что происходит в нише прямо сейчас
        </p>

        {/* Horizontal scroll instructions for desktop */}
        <div className="hidden lg:flex justify-end items-center space-x-2 text-[10px] tracking-widest text-brand-mid-gray uppercase mb-4 opacity-75">
          <span>Прокручивайте колёсиком мыши для осмотра</span>
          <span className="animate-pulse">→</span>
        </div>

        {/* Competitors List / Grid Container */}
        <div
          ref={containerRef}
          className="horizontal-snap-container flex lg:grid lg:grid-cols-5 gap-6 overflow-x-auto pb-8 -mx-6 px-6 lg:mx-0 lg:px-0 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {competitors.map((comp, idx) => (
            <div
              key={idx}
              className="reveal-on-scroll reveal-init horizontal-snap-item snap-start min-w-[280px] sm:min-w-[320px] lg:min-w-0 bg-white border border-brand-warmgray/30 p-8 flex flex-col justify-between hover:scale-[1.02] hover:shadow-lg transition-all duration-300 group cursor-default"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div>
                <span className="font-mono text-xs text-brand-gold font-semibold tracking-widest block mb-4">
                  {comp.number}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-black group-hover:text-brand-gold transition-colors duration-300">
                  {comp.name}
                </h3>
              </div>

              <div>
                {/* Horizontal Divider Line */}
                <div className="w-12 h-[1px] bg-brand-gold my-6 group-hover:w-full transition-all duration-500 ease-out" />
                <p className="text-sm text-brand-mid-gray leading-relaxed font-sans">
                  {comp.problem}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Full-width Quote banner */}
        <div className="reveal-on-scroll reveal-init border-t border-brand-warmgray/45 pt-12 mt-12 w-full text-center">
          <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-brand-gold leading-relaxed max-w-4xl mx-auto">
            «Ни один конкурент не показывает процесс как продукт. Это наша золотая ниша.»
          </p>
        </div>
      </div>
    </section>
  );
}
