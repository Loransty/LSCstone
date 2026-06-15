import React, { useEffect } from "react";
import { Sliders, Camera, Eye, Zap, Volume2, Shield } from "lucide-react";

interface Rubric {
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function Rubrics() {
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

    const elements = document.querySelectorAll(".reveal-on-scroll-rubrics");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const rubrics: Rubric[] = [
    {
      num: "01",
      title: "Инженерный Перфекционизм",
      description: "Видео с чертежами, допусками и структурными узлами монтажа. Говорим на одном техническом языке с дизайнерами и проектировщиками.",
      icon: <Sliders className="text-brand-gold h-5 w-5" />
    },
    {
      num: "02",
      title: "Рендер vs Реальность",
      description: "Эффектное попиксельное наложение 3D-визуализации проекта на готовое изделие SLC в интерьере. Железное доказательство мастерства.",
      icon: <Eye className="text-brand-gold h-5 w-5" />
    },
    {
      num: "03",
      title: "ASMR производства",
      description: "Никакой музыки — только чистый звук резки водяной струёй, бархатная полировка фасок, перемещение плит. Дарим тактильный опыт через экраны.",
      icon: <Volume2 className="text-brand-gold h-5 w-5" />
    },
    {
      num: "04",
      title: "Камень в интерьере",
      description: "Выверенные кинематографичные рум-туры реализованных объектов SLC. Идеальное социальное доказательство состоятельности компании в премиум сегменте.",
      icon: <Camera className="text-brand-gold h-5 w-5" />
    },
    {
      num: "05",
      title: "Портрет материала",
      description: "Сверхдетальная макро-съёмка природного мрамора, оникса, кварцита. Демонстрируем каждую прожилку. Камень как арт-произведение, а не стройматериал.",
      icon: <Zap className="text-brand-gold h-5 w-5" />
    },
    {
      num: "06",
      title: "Хроника объекта",
      description: "Мини-сериалы «От замера до сдачи готового интерьера». Зритель становится виртуальным свидетелем поэтапной безукоризненной реализации проекта.",
      icon: <Shield className="text-brand-gold h-5 w-5" />
    }
  ];

  return (
    <section
      id="rubrics"
      className="relative w-full bg-brand-offwhite text-brand-black py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow badge */}
        <p className="reveal-on-scroll-rubrics reveal-init text-[10px] md:text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase mb-3">
          РЕДАКЦИОННАЯ СЕТКА SMM
        </p>

        {/* Section Heading */}
        <h2 className="reveal-on-scroll-rubrics reveal-init font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 leading-tight max-w-4xl text-brand-black">
          Контент-система, а не <br />
          хаотичные публикации
        </h2>

        {/* Section Subheading */}
        <p className="reveal-on-scroll-rubrics reveal-init text-sm md:text-base text-brand-mid-gray uppercase tracking-widest font-medium mb-16 max-w-xl">
          6 рубрик, формирующих непрерывное желание работать с SLC
        </p>

        {/* Rubrics Grid table 3x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rubrics.map((rubric, idx) => (
            <div
              key={idx}
              className="reveal-on-scroll-rubrics reveal-init bg-white border border-brand-warmgray/20 p-8 flex flex-col justify-between hover:scale-[1.01] hover:shadow-lg transition-all duration-300 rounded-none group card-interactive"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div>
                {/* Header row inside rubric card */}
                <div className="flex justify-between items-center border-b border-brand-offwhite pb-4 mb-6">
                  <span className="font-serif text-lg font-bold text-brand-gold">
                    {rubric.num}
                  </span>
                  <div className="p-2 bg-brand-offwhite rounded-full border border-brand-warmgray/10 group-hover:bg-brand-charcoal group-hover:text-brand-gold transition-colors duration-500">
                    {rubric.icon}
                  </div>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-black mb-3 group-hover:text-brand-gold transition-colors duration-300">
                  {rubric.title}
                </h3>
              </div>

              <p className="text-sm text-brand-mid-gray leading-relaxed font-sans">
                {rubric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
