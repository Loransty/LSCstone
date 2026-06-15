import { useEffect } from "react";
import { NumberCounter } from "./NumberCounter";
import { Award, Layers, HelpCircle, Laptop } from "lucide-react";

interface ExpertTool {
  name: string;
  role: string;
  description: string;
  features: string[];
}

export function Expertise() {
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

    const elements = document.querySelectorAll(".reveal-on-scroll-expertise");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const tools: ExpertTool[] = [
    {
      name: "Adobe Premiere Pro",
      role: "ПРОФЕССИОНАЛЬНЫЙ МОНТАЖ",
      description: "Первоклассный видеомонтаж любой сложности. Попиксельная цветокоррекция, глубокая работа со сложным ASMR саунд-дизайном (выравнивание шумов, динамическая компрессия, подчеркивание звука воды и резки).",
      features: ["ASMR sound mapping", "Кинематографичная цветокоррекция", "Кинетические переходы"]
    },
    {
      name: "After Effects",
      role: "СЛОЖНЫЙ МОУШН-ДИЗАЙН",
      description: "Создание утонченной инженерной инфографики профессионального уровня. Отрисовка чертежей, выносок с точными размерами, векторных допусков на изделия и динамических CAD-схем поверх живого кадра.",
      features: ["Инфографика чертежей", "Векторные выноски", "Кад-трекинг элементов"]
    },
    {
      name: "Figma",
      role: "ЖУРНАЛЬНАЯ ВЕРСТКА",
      description: "Проектирование контент-дизайна для каруселей в эстетике швейцарской типографики. Тщательно настроенная сетка, строгая шрифтовая иерархия, минималистичные графические акценты премиум-класса.",
      features: ["Швейцарская сетка", "Шрифтовые пары", "Минималистичные акценты"]
    }
  ];

  return (
    <section
      id="expertise"
      className="relative w-full bg-brand-black text-white py-24 px-6 md:px-12 overflow-hidden border-b border-brand-charcoal"
    >
      <div className="mx-auto max-w-7xl">
        {/* Rows Header content split */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          
          {/* Header left */}
          <div className="max-w-3xl">
            <p className="reveal-on-scroll-expertise reveal-init text-[10px] md:text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase mb-3">
              КОММУНИКАЦИОННЫЕ ИНСТРУМЕНТЫ
            </p>
            <h2 className="reveal-on-scroll-expertise reveal-init font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
              Полный цикл производства — <br className="hidden sm:inline" />
              один специалист, ноль посредников
            </h2>
          </div>

          {/* Badge right */}
          <div className="reveal-on-scroll-expertise reveal-init flex items-center space-x-4 bg-brand-charcoal/40 border border-brand-charcoal p-6 lg:p-8 min-w-[240px]">
            <div className="font-serif text-6xl font-bold text-brand-gold">
              <NumberCounter value={3} suffix="+" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9A9590] font-semibold">лет опыта</p>
              <p className="text-[10px] text-brand-gold font-medium mt-1">Реализации в премиум-SMM</p>
            </div>
          </div>

        </div>

        {/* 3 Instrumental Cards block */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {tools.map((tool, idx) => (
            <div
              key={idx}
              className="reveal-on-scroll-expertise reveal-init bg-brand-charcoal/30 border border-brand-charcoal p-8 flex flex-col justify-between hover:border-brand-gold/40 hover:bg-brand-charcoal/50 transition-all duration-300 rounded-none group"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-brand-warmgray font-mono block mb-2">
                  {tool.role}
                </span>
                
                <h3 className="font-serif text-2xl font-bold text-brand-gold group-hover:text-brand-goldlight transition-colors duration-300 mb-6 border-b border-brand-charcoal pb-4">
                  {tool.name}
                </h3>

                <p className="text-sm text-brand-warmgray/80 leading-relaxed font-sans mb-8">
                  {tool.description}
                </p>
              </div>

              {/* Miniature spec labels list */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-brand-charcoal/40">
                {tool.features.map((feat, fIdx) => (
                  <span
                    key={fIdx}
                    className="text-[9px] font-mono tracking-widest text-brand-warmgray/60 uppercase border border-brand-charcoal px-2.5 py-1"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner row */}
        <div className="reveal-on-scroll-expertise reveal-init border-t border-brand-charcoal pt-8 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4">
          <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-brand-warmgray">
            «Вы получаете слаженную команду полноценного медиа-продакшена в лице одного высокоэффективного эксперта.»
          </p>
          <span className="text-[10px] tracking-[0.25em] font-bold text-brand-gold uppercase flex-shrink-0">
            ЦЕЛЫЙ ПРОДАКШН БЕЗ АГЕНТСТВ
          </span>
        </div>
      </div>
    </section>
  );
}
