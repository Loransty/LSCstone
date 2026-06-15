import React, { useEffect } from "react";
import { Search, Compass, Cpu, CheckSquare, BarChart } from "lucide-react";

interface TimelineStep {
  idx: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
}

export function Process() {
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

    const elements = document.querySelectorAll(".reveal-on-scroll-process");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const steps: TimelineStep[] = [
    {
      idx: "01",
      name: "Стратегический аудит",
      desc: "Устанавливаем векторы. Анализируем профили конкурентов, текущую целевую аудиторию и прорабатываем контент-позиционирование.",
      icon: <Search size={18} />
    },
    {
      idx: "02",
      name: "Контент-план",
      desc: "Создаём редакционную матрицу на месяц. Стабилизируем рубрики, форматы и утверждаем подробный календарный график публикаций.",
      icon: <Compass size={18} />
    },
    {
      idx: "03",
      name: "Производство",
      desc: "Создаем шедевры. Осуществляем профессиональный монтаж, ASMR саунд-дизайн, сложный моушн-дизайн AE и журнальную верстку.",
      icon: <Cpu size={18} />
    },
    {
      idx: "04",
      name: "Публикация",
      desc: "Выходим в эфир. Систематически размещаем материалы строго по расписанию. Тщательно прописываем тексты, выставляем геотеги и хэштеги.",
      icon: <CheckSquare size={18} />
    },
    {
      idx: "05",
      name: "Аналитика",
      desc: "Оцениваем твердый результат. Подготавливаем прозрачный ежемесячный отчет: охваты аудитории, рост лояльности и вовлеченности.",
      icon: <BarChart size={18} />
    }
  ];

  return (
    <section
      id="process"
      className="relative w-full bg-brand-black text-white py-24 px-6 md:px-12 overflow-hidden border-b border-brand-charcoal"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow badge */}
        <p className="reveal-on-scroll-process reveal-init text-[10px] md:text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase mb-3">
          РАБОЧИЙ МАРШРУТ
        </p>

        {/* Section Heading */}
        <h2 className="reveal-on-scroll-process reveal-init font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-20 leading-tight max-w-4xl">
          От первого звонка <br className="sm:hidden" />
          до выхода контента
        </h2>

        {/* Timeline wrapper */}
        <div className="relative">
          
          {/* Desktop connecting dashed line (hidden on mobile) */}
          <div className="hidden lg:block absolute top-[43px] left-[5%] right-[5%] h-[1px] border-t border-dashed border-brand-gold/40 z-0" />

          {/* Timeline Nodes Grid */}
          <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 z-10">
            {steps.map((step, idx) => (
              <div
                key={idx}
                className="reveal-on-scroll-process reveal-init flex flex-col items-center lg:items-start text-center lg:text-left relative group"
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {/* Node Ring Icon */}
                <div className="h-22 w-22 rounded-full border border-brand-charcoal bg-brand-black flex items-center justify-center relative mb-6 z-10 group-hover:border-brand-gold hover:scale-105 transition-all duration-300">
                  
                  {/* Outer breathing pulse ring */}
                  <div className="absolute inset-0 rounded-full border border-transparent group-hover:border-brand-gold/20 group-hover:scale-115 transition-all duration-500 ease-out" />
                  
                  {/* Gold index number badge */}
                  <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-black text-[9px] font-mono font-bold h-5 w-5 rounded-full flex items-center justify-center">
                    {step.idx}
                  </span>

                  <div className="text-brand-gold group-hover:text-brand-goldlight transition-colors duration-300">
                    {step.icon}
                  </div>
                </div>

                {/* Left/Right desktop connectors indicator arrow */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-[35px] -right-[15%] text-brand-gold/45 z-0 font-bold select-none group-hover:translate-x-1 transition-transform">
                    →
                  </div>
                )}

                {/* Step contents */}
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-brand-gold transition-colors duration-300">
                    {step.name}
                  </h3>
                  
                  <p className="text-sm text-brand-warmgray/80 leading-relaxed font-sans max-w-xs mx-auto lg:mx-0">
                    {step.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
