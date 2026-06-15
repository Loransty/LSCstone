import { useEffect } from "react";
import { NumberCounter } from "./NumberCounter";
import { Compass, ShieldAlert, Sparkles, Sliders } from "lucide-react";

export function Strategy() {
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

    const elements = document.querySelectorAll(".reveal-on-scroll-strategy");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="strategy"
      className="relative w-full bg-brand-black text-white py-24 px-6 md:px-12 overflow-hidden border-b border-brand-charcoal"
    >
      {/* Background Subtle grid lines for high-tech engineered aesthetic */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#C8C0B5_1px,transparent_1px),linear-gradient(to_bottom,#C8C0B5_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Eyebrow label */}
        <p className="reveal-on-scroll-strategy reveal-init text-[10px] md:text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase mb-3">
          СТРАТЕГИЯ ПОЗИЦИОНИРОВАНИЯ
        </p>

        {/* Section Heading */}
        <h2 className="reveal-on-scroll-strategy reveal-init font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-16 leading-tight max-w-4xl">
          Две аудитории — <br className="sm:hidden" />
          два языка коммуникации
        </h2>

        {/* 2 Blocks Row: 90/10 Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: B2B (90%) - Taking 8 cols */}
          <div className="reveal-on-scroll-strategy reveal-init lg:col-span-8 bg-brand-charcoal/40 border border-brand-charcoal p-8 md:p-12 flex flex-col justify-between relative group hover:border-brand-gold/40 transition-colors duration-500 rounded-none">
            {/* Top Badge label */}
            <div className="absolute top-0 right-0 bg-brand-charcoal border-b border-l border-brand-charcoal text-[9px] uppercase tracking-widest text-brand-gold px-4 py-1.5 font-semibold">
              B2B СЕГМЕНТ
            </div>

            <div>
              {/* Huge animated counter percentage */}
              <div className="flex items-baseline mb-4">
                <span className="font-serif text-[100px] md:text-[120px] font-bold text-brand-gold leading-none">
                  <NumberCounter value={90} suffix="%" />
                </span>
                <span className="text-brand-warmgray text-sm md:text-base tracking-wider uppercase font-medium ml-4">
                  Архитекторы & Дизайнеры
                </span>
              </div>

              <span className="inline-block border border-brand-gold/40 bg-brand-gold/5 text-[10px] text-brand-gold tracking-widest uppercase font-semibold px-3 py-1 mb-8">
                ИНЖЕНЕРНЫЙ ПЕРФЕКЦИОНИЗМ
              </span>

              {/* Bullet list with custom golden dots */}
              <ul className="space-y-4 mb-10 max-w-2xl">
                {[
                  "Моушн-графика: чертежи, точные размеры, допуски наложенные поверх живого видео",
                  "Макро-съёмка идеальных стыков, торцов, фасок и текстуры срезов камня",
                  "Контент как исчерпывающий технический аргумент выбора в пользу SLC",
                  "Язык коммуникации: сухие факты, инженерная точность и визуальная безупречность"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start text-sm sm:text-base text-brand-warmgray/90 leading-relaxed font-sans">
                    <span className="h-2 w-2 rounded-none bg-brand-gold rotate-45 mr-3 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pain point callout card */}
            <div className="border-l-2 border-brand-gold bg-brand-black/40 p-6">
              <div className="flex items-center space-x-3 text-brand-gold mb-2 font-semibold text-xs tracking-widest uppercase font-sans">
                <ShieldAlert size={16} />
                <span>Главная боль B2B клиента</span>
              </div>
              <p className="text-sm text-brand-warmgray leading-relaxed font-sans">
                «Страх технологических факапов подрядчика. Исключительно важны идеальные стыки и точное чтение сложнейших чертежей. Наш контент нивелирует этот барьер и закрывает страх еще до первого звонка.»
              </p>
            </div>
          </div>

          {/* Right Block: B2C (10%) - Taking 4 cols */}
          <div className="reveal-on-scroll-strategy reveal-init lg:col-span-4 bg-brand-charcoal/20 border border-brand-charcoal/60 p-8 md:p-12 flex flex-col justify-between relative group hover:border-brand-warmgray/40 transition-colors duration-500 rounded-none">
            {/* Top label */}
            <div className="absolute top-0 right-0 bg-brand-charcoal/60 border-b border-l border-brand-charcoal/60 text-[9px] uppercase tracking-widest text-[#9A9590] px-4 py-1.5 font-semibold">
              B2C СЕГМЕНТ
            </div>

            <div>
              {/* Huge counter */}
              <div className="flex items-baseline mb-4">
                <span className="font-serif text-[100px] md:text-[120px] font-bold text-brand-warmgray/40 leading-none group-hover:text-brand-warmgray/80 transition-colors duration-500">
                  <NumberCounter value={10} suffix="%" />
                </span>
                <span className="text-brand-warmgray text-sm tracking-wider uppercase font-medium ml-4">
                  Частные лица
                </span>
              </div>

              <span className="inline-block border border-brand-warmgray/40 bg-brand-warmgray/5 text-[10px] text-brand-warmgray tracking-widest uppercase font-semibold px-3 py-1 mb-8">
                ЭСТЕТИКА ТИХОЙ РОСКОШИ
              </span>

              {/* Bullet list */}
              <ul className="space-y-4 mb-10">
                {[
                  "Завораживающие ASMR-видео раскроя и полировки натурального камня",
                  "Кинематографичные рум-туры готовых роскошных объектов",
                  "Камень как произведение искусства, а не просто стройматериал",
                  "Язык коммуникации: визуальная красота, уникальность, вечность и статус"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start text-sm text-brand-warmgray/90 leading-relaxed font-sans">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-warmgray mr-3 mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Aesthetic highlight banner */}
            <div className="border border-brand-charcoal bg-brand-charcoal/30 p-5 flex items-start space-x-3 text-xs text-brand-warmgray/70 italic">
              <Sparkles size={16} className="text-brand-gold flex-shrink-0 mt-0.5" />
              <span>Фокусируемся на тактильности, ощущении вечности и эксклюзивности каждого каменного слэба.</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
