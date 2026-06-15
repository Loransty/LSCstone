import { useEffect } from "react";
import { Link2, Instagram, Award, Sparkles } from "lucide-react";

interface BenchmarkAccount {
  handle: string;
  badge: string;
  title: string;
  description: string;
  image: string;
}

export function Benchmarks() {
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

    const elements = document.querySelectorAll(".reveal-on-scroll-benchmarks");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const accounts: BenchmarkAccount[] = [
    {
      handle: "@ciot",
      badge: "FASHION MEDIA",
      title: "Instagram как первоклассный медиа-бренд",
      description: "Ведут аккаунт как полноценный глянцевый журнал. Каждый кадр — готовая стильная обложка с идеальной композицией. Никакого компромисса в эстетике и качестве цветокоррекции.",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80"
    },
    {
      handle: "@abcstone",
      badge: "ENGINEERING GRAPHICS",
      title: "Лидеры технической и архитектурной визуализации",
      description: "Короли детализации. Накладывают реальные чертежные размеры, названия карьеров добычи, текстурные карты и макроснимки — идеальный язык для разговора с архитекторами.",
      image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80"
    },
    {
      handle: "@rmgstone",
      badge: "LIVE REPORTRAGE",
      title: "Кинематографичный репортаж из эпицентра",
      description: "Дорогой и динамичный монтаж со сложных монтажей и производства. Зритель на физическом уровне ощущает масштаб слэбов, вес каменных глыб, точность швов и грандиозность сборки.",
      image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80"
    }
  ];

  return (
    <section
      id="benchmarks"
      className="relative w-full bg-[#141414] text-white py-24 px-6 md:px-12 overflow-hidden border-b border-brand-charcoal"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow badge */}
        <p className="reveal-on-scroll-benchmarks reveal-init text-[10px] md:text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase mb-3">
          МИРОВЫЕ СТАНДАРТЫ КОНТЕНТА
        </p>

        {/* Section Heading */}
        <h2 className="reveal-on-scroll-benchmarks reveal-init font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 leading-tight max-w-4xl">
          США диктуют моду. <br className="xs:hidden" />
          Мы переносим подход.
        </h2>

        {/* Section Subtitle */}
        <p className="reveal-on-scroll-benchmarks reveal-init text-sm md:text-base text-brand-warmgray uppercase tracking-widest font-medium mb-16 max-w-xl">
          Ориентиры лучших практик глобальной каменной индустрии
        </p>

        {/* Benchmarks Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {accounts.map((acc, idx) => (
            <div
              key={idx}
              className="reveal-on-scroll-benchmarks reveal-init bg-[#1E1E1E] border border-brand-charcoal flex flex-col justify-between group overflow-hidden hover:border-brand-gold/45 transition-all duration-300 rounded-none relative"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Image header placeholder */}
              <div className="h-44 w-full relative overflow-hidden bg-brand-charcoal">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500 opacity-60"
                  style={{ backgroundImage: `url('${acc.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] to-transparent" />
                <div className="absolute top-4 right-4 bg-brand-black/80 backdrop-blur rounded-full p-2 border border-brand-charcoal text-brand-gold">
                  <Instagram size={14} />
                </div>
              </div>

              {/* Main Text Content */}
              <div className="p-8 pb-12 flex-1 flex flex-col justify-between">
                <div>
                  <div className="mb-4">
                    <span className="text-[10px] tracking-[0.2em] font-semibold text-brand-warmgray font-mono block">
                      {acc.badge}
                    </span>
                    <h3 className="font-serif text-3xl font-extrabold text-brand-gold hover:text-brand-goldlight transition-colors duration-300 mt-1 cursor-default">
                      {acc.handle}
                    </h3>
                  </div>

                  <h4 className="text-sm font-sans font-semibold text-white tracking-wide mb-3">
                    {acc.title}
                  </h4>

                  <p className="text-sm text-brand-warmgray/80 leading-relaxed font-sans mt-2">
                    {acc.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-brand-charcoal/40 pt-4 flex items-center justify-between">
                  <span className="text-[9px] tracking-widest text-[#9A9590] uppercase uppercase">
                    Заимствуемый концепт
                  </span>
                  <div className="text-brand-gold flex items-center space-x-1 hover:text-brand-goldlight transition-colors cursor-pointer text-xs font-semibold">
                    <span>Смотреть</span>
                    <Link2 size={12} />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Final callout row */}
        <div className="reveal-on-scroll-benchmarks reveal-init mt-16 text-center">
          <p className="font-serif italic text-2xl sm:text-3xl text-brand-gold max-w-4xl mx-auto py-4 border-t border-b border-brand-charcoal">
            «Такого контента в СНГ в нише натурального камня — нет. Пока.»
          </p>
        </div>
      </div>
    </section>
  );
}
