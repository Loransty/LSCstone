import { useEffect, useState } from "react";
import { Play, Layers, Compass, Smartphone, Eye, BookOpen, MonitorUp } from "lucide-react";

interface ContentCard {
  number: string;
  title: string;
  description: string;
  tool: string;
  mock: string; // Type of mockup mock-1, mock-2 etc.
}

export function WhatWeProduce() {
  const [activeTab, setActiveTab] = useState<string>("all");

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

    const elements = document.querySelectorAll(".reveal-on-scroll-produce");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const cards: ContentCard[] = [
    {
      number: "01",
      title: "Reels / Shorts",
      description: "Вертикальный формат для максимального охвата холодного рынка. Кинематографичный монтаж, профессиональный ASMR саунд-дизайн и процесс обработки камня как зрелище.",
      tool: "Adobe Premiere Pro",
      mock: "reels"
    },
    {
      number: "02",
      title: "Карусели",
      description: "Выверенная журнальная верстка. Комбинация сухих технических характеристик с роскошной эстетикой готового интерьера. Слайды, которые хочется сохранять и пересылать.",
      tool: "Figma",
      mock: "carousel"
    },
    {
      number: "03",
      title: "After Effects / Моушн",
      description: "Чертежи, допуски и точные размеры, наложенные поверх реального видеоматериала. Сложная инженерная моушн-графика, формирующая авторитет и доверие у архитекторов.",
      tool: "Adobe After Effects",
      mock: "motion"
    },
    {
      number: "04",
      title: "Stories / Highlights",
      description: "Ежедневное доверительное присутствие в реальном времени. Тонкий закадровый процесс, демонстрация CNC-станков в действии, экспертные Q&A и статус объектов онлайн.",
      tool: "Adobe Premiere Pro",
      mock: "stories"
    },
  ];

  return (
    <section
      id="formats"
      className="relative w-full bg-brand-offwhite text-brand-black py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow badge */}
        <p className="reveal-on-scroll-produce reveal-init text-[10px] md:text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase mb-3">
          РАЗНООБРАЗИЕ ФОРМАТОВ
        </p>

        {/* Section Heading */}
        <h2 className="reveal-on-scroll-produce reveal-init font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-16 leading-tight max-w-4xl text-brand-black">
          Каждая единица контента — <br className="hidden sm:inline" />
          визуальный аргумент
        </h2>

        {/* Grid 2x2 with mockups */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="reveal-on-scroll-produce reveal-init bg-white border border-brand-warmgray/20 p-8 md:p-10 flex flex-col md:flex-row gap-8 justify-between hover:-translate-y-2 hover:shadow-xl transition-all duration-300 rounded-none group card-interactive"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Content text metadata */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-serif text-3xl font-bold text-brand-gold">
                      {card.number}
                    </span>
                    <span className="text-[10px] tracking-widest font-mono uppercase text-brand-mid-gray bg-brand-offwhite px-2.5 py-1">
                      {card.tool}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-brand-black mb-4 group-hover:text-brand-gold transition-colors duration-300">
                    {card.title}
                  </h3>
                  
                  <p className="text-sm text-brand-mid-gray leading-relaxed font-sans mb-6">
                    {card.description}
                  </p>
                </div>

                <div className="text-[9px] uppercase tracking-widest text-[#9A9590] font-semibold border-t border-brand-offwhite pt-4">
                  Специалист: Весь цикл под ключ
                </div>
              </div>

              {/* Precise CSS/SVG smartphone/content Mockup Preview */}
              <div className="w-full md:w-[150px] lg:w-[170px] h-[240px] flex-shrink-0 bg-brand-black relative rounded-none overflow-hidden border border-brand-charcoal self-center">
                {card.mock === "reels" && (
                  <div className="h-full w-full relative">
                    {/* Marble background */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-85"
                      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=300&q=80')` }}
                    />
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
                    
                    {/* Interactive play circle overlay */}
                    <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center">
                      <div className="h-10 w-10 flex items-center justify-center rounded-full bg-brand-gold/90 text-brand-black shadow-lg animate-pulse">
                        <Play size={16} fill="currentColor" className="ml-0.5" />
                      </div>
                    </div>

                    {/* Interface Overlay simulation */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[8px] font-mono tracking-widest text-brand-gold uppercase font-bold mb-1">@slcstone</p>
                      <p className="text-[8px] opacity-90 line-clamp-2 leading-snug">Идеальный шов 1.2мм на итальянском станке Donatoni...</p>
                    </div>
                    {/* Progress bar mock */}
                    <div className="absolute bottom-0 left-0 w-3/4 h-[2px] bg-brand-gold" />
                  </div>
                )}

                {card.mock === "carousel" && (
                  <div className="h-full w-full bg-brand-offwhite text-brand-black p-3 flex flex-col justify-between relative">
                    {/* Grid texture for journal look */}
                    <div className="absolute inset-0 opacity-[0.1] bg-[radial-gradient(#5A5550_1px,transparent_1px)] bg-[size:10px_10px]" />
                    
                    {/* Carousel Top header */}
                    <div className="z-10 flex justify-between items-center border-b border-brand-warmgray/40 pb-1.5 text-[8px] font-semibold text-brand-mid-gray">
                      <span>SLAB PREVIEW</span>
                      <span className="text-brand-gold">01 / 05</span>
                    </div>

                    {/* Image illustration thumb */}
                    <div 
                      className="z-10 w-full h-[110px] bg-cover bg-center border border-brand-warmgray/20 shadow-sm"
                      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=300&q=80')` }}
                    />

                    {/* Carousel Bottom metadata desc font */}
                    <div className="z-10">
                      <h4 className="font-serif text-[10px] font-bold text-brand-black leading-none">Marmara Extra</h4>
                      <p className="text-[6px] text-brand-mid-gray mt-1 leading-tight font-sans">Журнальная сетка и выверенная типографика.</p>
                    </div>

                    {/* Horizontal swipe dots */}
                    <div className="absolute bottom-2 inset-x-0 flex justify-center space-x-1">
                      <span className="h-1 w-2 bg-brand-gold rounded-full" />
                      <span className="h-1 w-1 bg-brand-warmgray rounded-full" />
                      <span className="h-1 w-1 bg-brand-warmgray rounded-full" />
                    </div>
                  </div>
                )}

                {card.mock === "motion" && (
                  <div className="h-full w-full relative bg-brand-black overflow-hidden">
                    {/* Product visual screen */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-65"
                      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80')` }}
                    />
                    
                    {/* After Effects vector/cad blueprint simulator */}
                    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      {/* Bounding box vectors */}
                      <rect x="15" y="45" width="120" height="130" stroke="#B8985A" strokeWidth="1" strokeDasharray="3,3" fill="none" />
                      
                      {/* Corner marks */}
                      <circle cx="15" cy="45" r="2.5" fill="#B8985A" />
                      <circle cx="135" cy="45" r="2.5" fill="#B8985A" />
                      <circle cx="15" cy="175" r="2.5" fill="#B8985A" />
                      <circle cx="135" cy="175" r="2.5" fill="#B8985A" />

                      {/* Distance callouts */}
                      <line x1="15" y1="35" x2="135" y2="35" stroke="#B8985A" strokeWidth="1" />
                      <text x="75" y="30" fill="#B8985A" fontSize="7" textAnchor="middle" fontFamily="monospace">820 мм</text>
                      
                      <line x1="145" y1="45" x2="145" y2="175" stroke="#B8985A" strokeWidth="1" />
                      <text x="148" y="115" fill="#B8985A" fontSize="7" transform="rotate(90 148 115)" textAnchor="middle" fontFamily="monospace">CNC CUT</text>
                    </svg>

                    <div className="absolute top-2 left-2 bg-brand-gold/95 text-brand-black px-1.5 py-0.5 text-[6px] font-mono font-bold tracking-widest uppercase">
                      RENDER MATCH
                    </div>

                    <div className="absolute bottom-2 left-2 right-2 text-[7px] text-white/90 font-mono flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <span className="h-1 w-1 bg-red-600 rounded-full animate-ping" />
                        REC
                      </span>
                      <span>24 FPS</span>
                    </div>
                  </div>
                )}

                {card.mock === "stories" && (
                  <div className="h-full w-full relative">
                    {/* active story photo */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-85"
                      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=300&q=80')` }}
                    />
                    
                    {/* Story status headers */}
                    <div className="absolute top-2 inset-x-2 flex space-x-1">
                      <span className="h-[2px] flex-1 bg-brand-gold" />
                      <span className="h-[2px] flex-1 bg-brand-gold" />
                      <span className="h-[2px] flex-1 bg-white/40" />
                    </div>

                    {/* Logo token */}
                    <div className="absolute top-4 left-3 flex items-center space-x-1.5">
                      <div className="h-4 w-4 rounded-full border border-brand-gold bg-brand-charcoal flex items-center justify-center font-serif text-[6px] font-bold text-brand-gold">S</div>
                      <span className="text-[7px] text-white font-semibold font-sans">slcstone • 3 h</span>
                    </div>

                    {/* Interactive Q&A window simulated sticker */}
                    <div className="absolute bottom-4 left-2.5 right-2.5 bg-white/90 backdrop-blur border border-brand-warmgray/30 p-2 text-center shadow-lg">
                      <p className="text-[7px] text-brand-black font-semibold uppercase tracking-widest font-sans mb-1">Задать вопрос технологу</p>
                      <div className="bg-brand-offwhite rounded-none p-1 border border-brand-warmgray/20">
                        <p className="text-[6px] text-brand-mid-gray italic">Ваш вопрос по сухой сборке...</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
