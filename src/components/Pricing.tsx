import { useEffect } from "react";
import { NumberCounter } from "./NumberCounter";
import { Check, Star } from "lucide-react";

interface PlanFeature {
  text: string;
}

interface Plan {
  name: string;
  price: number;
  featured: boolean;
  frequency: string;
  features: PlanFeature[];
}

export function Pricing() {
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

    const elements = document.querySelectorAll(".reveal-on-scroll-pricing");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const plans: Plan[] = [
    {
      name: "БАЗОВЫЙ ПРЕМИУМ",
      price: 50000,
      featured: false,
      frequency: "/мес",
      features: [
        { text: "8 высококлассных видео + 4 карусели" },
        { text: "Базовый профессиональный монтаж исходников клиента" },
        { text: "Полноценное ведение ежедневных Stories" },
        { text: "Экспертный подбор геолокаций и хэштегов" },
        { text: "Ежемесячный аналитический отчёт по показателям" }
      ]
    },
    {
      name: "БИЗНЕС-МАСШТАБ",
      price: 70000,
      featured: true,
      frequency: "/мес",
      features: [
        { text: "12 высококлассных видео + 8 каруселей" },
        { text: "Глубокий ASMR саунд-дизайн производства" },
        { text: "Специфическая моушн-графика After Effects" },
        { text: "Удалённый контроль выездных съёмок клиентов" },
        { text: "Приоритетная круглосуточная поддержка" }
      ]
    },
    {
      name: "МЕДИА ПОД КЛЮЧ",
      price: 90000,
      featured: false,
      frequency: "/мес",
      features: [
        { text: "16–20 высококлассных видео + 12 каруселей" },
        { text: "Уникальная сложная рубрика «Рендер vs Реальность»" },
        { text: "Отрисовка премиального моушн-дизайна технических узлов" },
        { text: "Ведение и выкладка контента на смежных платформах" },
        { text: "Полный сквозной медиа-аудит существующего профиля" }
      ]
    }
  ];

  const handleStartPlan = (planName: string) => {
    const ctaSection = document.getElementById("cta");
    if (ctaSection) {
      const headerOffset = 64;
      const elementPosition = ctaSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      // Optionally prefill something or change input text
      const commentInput = document.getElementById("cta-input") as HTMLTextAreaElement;
      if (commentInput) {
        commentInput.value = `Здравствуйте! Меня заинтересовал тариф «${planName}» для компании SLC. Давайте обсудим сотрудничество.`;
      }
    }
  };

  return (
    <section
      id="pricing"
      className="relative w-full bg-brand-offwhite text-brand-black py-24 px-6 md:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow badge */}
        <p className="reveal-on-scroll-pricing reveal-init text-[10px] md:text-xs font-semibold tracking-[0.25em] text-brand-gold uppercase mb-3">
          ТАРИФНЫЕ ПЛАНЫ
        </p>

        {/* Section Heading */}
        <h2 className="reveal-on-scroll-pricing reveal-init font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 leading-tight max-w-4xl text-brand-black">
          Выберите уровень присутствия
        </h2>

        {/* Section Subtitle */}
        <p className="reveal-on-scroll-pricing reveal-init text-sm md:text-base text-brand-mid-gray uppercase tracking-widest font-medium mb-16 max-w-xl">
          Инвестируйте в безукоризненное цифровое лицо вашей компании
        </p>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`reveal-on-scroll-pricing reveal-init flex flex-col justify-between p-8 md:p-10 transition-all duration-300 rounded-none relative ${
                plan.featured
                  ? "bg-brand-charcoal text-white border-2 border-brand-gold shadow-2xl scale-[1.03] lg:scale-[1.05] z-10"
                  : "bg-white text-brand-black border border-brand-warmgray/20 shadow-lg hover:scale-[1.02] hover:shadow-xl"
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Featured Badge recommended */}
              {plan.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-black text-[9px] uppercase tracking-[0.25em] font-extrabold px-4 py-1 flex items-center gap-1.5 shadow">
                  <Star size={10} fill="currentColor" />
                  <span>РЕКОМЕНДУЕМЫЙ ТАРИФ</span>
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="border-b border-brand-warmgray/20 pb-6 mb-8 text-center">
                  <p className={`text-[10px] tracking-[0.2em] font-semibold uppercase mb-4 ${
                    plan.featured ? "text-brand-gold" : "text-brand-mid-gray"
                  }`}>
                    {plan.name}
                  </p>
                  
                  {/* Price Block with intersecting Counter */}
                  <div className="flex items-baseline justify-center">
                    <span className={`font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight ${
                      plan.featured ? "text-white" : "text-brand-black"
                    }`}>
                      <NumberCounter value={plan.price} suffix=" ₽" />
                    </span>
                    <span className="text-sm font-sans font-medium text-[#9A9590] ml-1">
                      {plan.frequency}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start text-xs sm:text-sm leading-relaxed">
                      <Check className={`h-4.5 w-4.5 flex-shrink-0 mr-3 mt-0.5 ${
                        plan.featured ? "text-brand-gold" : "text-brand-gold"
                      }`} />
                      <span className={plan.featured ? "text-brand-warmgray" : "text-brand-mid-gray"}>
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleStartPlan(plan.name)}
                className={`w-full py-4.5 text-[10px] tracking-widest uppercase font-bold text-center border transition-all duration-300 rounded-none cursor-pointer ${
                  plan.featured
                    ? "bg-brand-gold border-brand-gold text-brand-black hover:bg-white hover:border-white hover:text-brand-black"
                    : "border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black"
                }`}
                id={`btn-plan-${idx}`}
              >
                Начать
              </button>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
