import { useEffect, useState } from "react";
import { MessageSquare, Calendar, Compass, Paperclip } from "lucide-react";

export function CTA() {
  const [typedMessage, setTypedMessage] = useState("");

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

    const elements = document.querySelectorAll(".reveal-on-scroll-cta");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      num: "1",
      title: "Обсудить стратегию",
      desc: "Бесплатная стратегическая консультация (30 минут), где мы разберем точки роста вашего текущего SMM.",
      icon: <Calendar size={18} />
    },
    {
      num: "2",
      title: "Выбрать тариф",
      desc: "Подбор оптимального пакета услуг на основе вашего бюджета. Официальный старт работ в течение 5 рабочих дней.",
      icon: <Compass size={18} />
    },
    {
      num: "3",
      title: "Запустить контент",
      desc: "Начало съемок и публикация первых проработанных постов и Reels уже в течение первой недели.",
      icon: <Paperclip size={18} />
    }
  ];

  const getWhatsAppLink = () => {
    const defaultText = "Здравствуйте! Хочу обсудить комплексное SMM-сопровождение и видеопродакшн для компании SLC.";
    const encodedText = encodeURIComponent(typedMessage.trim() || defaultText);
    return `https://wa.me/79999999999?text=${encodedText}`;
  };

  return (
    <section
      id="cta"
      className="relative w-full bg-[#B8985A] text-black py-24 px-6 md:px-12 overflow-hidden"
    >
      {/* Visual background vector circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] border border-black/8 rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[450px] border border-black/15 rounded-full pointer-events-none z-0" />

      <div className="relative mx-auto max-w-7xl z-10 flex flex-col items-center text-center">
        {/* Eyebrow Label */}
        <p className="reveal-on-scroll-cta reveal-init text-[10px] md:text-xs font-bold tracking-[0.25em] text-black/80 uppercase mb-4">
          СВЯЖИТЕСЬ СО МНОЙ ПРЯМО СЕЙЧАС
        </p>

        {/* Section Main Title */}
        <h2 className="reveal-on-scroll-cta reveal-init font-serif text-6xl sm:text-7xl md:text-[96px] font-bold text-black leading-none mb-6">
          Готовы начать?
        </h2>

        {/* Section Subtitle */}
        <p className="reveal-on-scroll-cta reveal-init font-serif italic text-lg sm:text-xl md:text-2xl text-black/85 max-w-3xl mb-16 px-4">
          «Ваши конкуренты просто публикуют контент. Вы же — создаёте полноценное медиа о премиальном натуральном камне.»
        </p>

        {/* 3 Action block items row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mb-16 text-left">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="reveal-on-scroll-cta reveal-init bg-black/5 border border-black/10 p-8 flex flex-col justify-between hover:bg-black/10 transition-all duration-300"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="font-serif text-3xl font-extrabold text-black/60">
                    0{step.num}
                  </span>
                  <div className="p-2 border border-black/10 rounded-full text-black/70">
                    {step.icon}
                  </div>
                </div>

                <h3 className="font-sans text-lg font-bold text-black mb-3">
                  {step.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-black/75 leading-relaxed font-sans">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Dynamic comment message compositor tool for WhatsApp */}
        <div className="reveal-on-scroll-cta reveal-init w-full max-w-xl bg-black/10 border border-black/15 p-6 md:p-8 mb-8 text-left">
          <label htmlFor="cta-input" className="block text-[10px] tracking-widest font-bold uppercase text-black/80 mb-2.5 font-sans">
            Сообщение в WhatsApp (необязательно)
          </label>
          <textarea
            id="cta-input"
            rows={3}
            value={typedMessage}
            onChange={(e) => setTypedMessage(e.target.value)}
            placeholder="Напишите пару слов или укажите ваш тариф, и кликните на кнопку ниже..."
            className="w-full text-sm placeholder-black/50 text-black bg-white/40 border border-black/10 focus:border-black/50 focus:bg-white/60 focus:outline-none p-4 font-sans resize-none transition-all duration-300"
          />
        </div>

        {/* Big CTA Button */}
        <div className="reveal-on-scroll-cta reveal-init">
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-white hover:bg-white hover:text-black hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 text-xs sm:text-sm tracking-[0.2em] uppercase font-bold px-12 py-5.5 shadow-[0_10px_30px_rgba(0,0,0,0.15)] rounded-none"
            id="whatsapp-cta-anchor"
          >
            Написать в WhatsApp →
          </a>
        </div>

        {/* Standard footer container */}
        <div className="mt-24 pt-8 w-full border-t border-black/15 text-[10px] tracking-[0.25em] text-black/60 uppercase font-sans">
          <span>{new Date().getFullYear()} INDUSTRIAL LUXURY • Энциклопедия каменных решений</span>
        </div>

      </div>
    </section>
  );
}
