import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Gem,
  Wallet,
  Clock,
  MessageCircle,
  Sparkles,
  Gift,
  Star,
  Quote,
  X,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import aboutBg from "@/assets/about-bg.jpg";
import reviewsBg from "@/assets/reviews-bg.jpg";
import reviewGolubev from "@/assets/review-golubev.jpg.asset.json";
import reviewOlga from "@/assets/review-olga.png.asset.json";
import reviewEgoraxx from "@/assets/review-egoraxx.jpg.asset.json";


export const Route = createFileRoute("/")({
  component: Landing,
});

const TELEGRAM_URL = "https://t.me/MatveyVEB";

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const on = () => setY(window.scrollY);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return y;
}

function Landing() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    // Prevent browser from restoring scroll to a hash (#portfolio, etc.) on reload
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
    const t = setTimeout(() => setLoaded(true), 900);
    return () => clearTimeout(t);
  }, []);


  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-atmosphere text-foreground">
      {!loaded && <Preloader />}
      <Header />
      <Hero />

      <About />
      <Testimonials />
      <CTASection />
      <Footer />

    </div>
  );
}


/* ---------- Preloader ---------- */
function Preloader() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background animate-preloader-out pointer-events-none">
      <div className="flex flex-col items-center gap-6">
        <div className="font-display text-4xl md:text-5xl italic tracking-wide text-foreground/95 px-4 py-2 leading-[1.4]">
          <span className="inline-block animate-title-rise">EMEDY</span>
        </div>
        <div className="relative h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
          <div className="absolute inset-y-0 left-0 bg-mint animate-progress" />
        </div>
      </div>
      <div className="absolute inset-0 animate-curtain bg-background origin-top" />
    </div>
  );
}

/* ---------- Header ---------- */
function Header() {
  return null;
}



/* ---------- Hero ---------- */
function Hero() {
  const y = useScrollY();
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Классическая скульптура на фоне морских скал"
          className="h-full w-full object-cover object-[center_20%] animate-hero-zoom"
          style={{ transform: `translateY(${y * 0.15}px) scale(1.05)` }}
          width={1920}
          height={1600}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/15 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/30" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-5 pt-32 pb-24 text-center">
        <h1
          className="font-display text-[clamp(2.6rem,7vw,5.75rem)] leading-[1.05] text-foreground animate-fade-up"
          style={{ animationDelay: "1.7s" }}
        >
          Истина в простоте
        </h1>
        <p
          className="mt-6 max-w-2xl text-base md:text-lg text-foreground/75 leading-relaxed animate-fade-up"
          style={{ animationDelay: "1.9s" }}
        >
          Создаю сайты любой сложности с премиальным визуалом по цене, которая
          вас удивит. Бесплатный концепт до старта работ.
        </p>


        <div
          className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto animate-fade-up"
          style={{ animationDelay: "2.1s" }}
        >
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-mint px-7 py-4 text-mint-foreground font-medium transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(185,230,179,0.7)] hover:-translate-y-0.5"
          >
            Заказать бесплатный референс
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#reviews"
            className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-foreground/90 font-medium backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/40"
          >
            Отзывы
          </a>
        </div>
      </div>


      <div
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: Math.max(0, 1 - y / 300) }}
      >
        <div className="w-6 h-10 rounded-full border border-foreground/40 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 rounded-full bg-foreground/70 animate-mouse" />
        </div>
        <span className="text-xs text-foreground/60">Листайте вниз</span>
      </div>
    </section>
  );
}


/* ---------- About ---------- */
function About() {
  const features = [
    { icon: Gem, title: "Премиальный визуал", text: "Создаю стильный дизайн, который выделяет ваш проект среди конкурентов." },
    { icon: Wallet, title: "Честные цены", text: "Доступные цены без скрытых платежей и лишних наценок.", badge: "от 1000 ₽" },
    { icon: Clock, title: "Быстрые сроки", text: "Соблюдаю дедлайны и всегда на связи на каждом этапе." },
    { icon: MessageCircle, title: "Всегда на связи", text: "Поддерживаю связь и отвечаю на вопросы в любое время." },
    { icon: Sparkles, title: "Индивидуальный подход", text: "Учитываю ваши цели и создаю уникальный дизайн под задачи." },
    { icon: Gift, title: "Бесплатный концепт", text: "Подготовлю концепт бесплатно, чтобы вы убедились в качестве." },
  ];
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-atmosphere z-10">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <img src={aboutBg} alt="" className="w-full h-full object-cover" loading="lazy" width={1600} height={900} />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <p className="text-xs tracking-[0.2em] text-mint uppercase mb-6 reveal">Обо мне и мой подход</p>
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-start">
          <div className="reveal">
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1]">
              Дорогой дизайн.<br />Честная цена.
            </h2>
            <div className="mt-5 inline-flex items-baseline gap-2">
              <span className="text-xs uppercase tracking-[0.3em] text-foreground/50">от</span>
              <span className="font-display text-3xl md:text-4xl text-mint">1000 ₽</span>
            </div>
          </div>
          <p className="text-foreground/75 text-base md:text-lg leading-relaxed md:pt-4 reveal">
            Я молодой веб-дизайнер. Моя фишка — делать дорогой дизайн за
            маленький прайс. Я не берусь только за крупные интернет-магазины,
            но во всём остальном — я сделаю всё: лендинги, многостраничники,
            визитки и сложные интерфейсы.
          </p>
        </div>

        <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 border-t border-white/5 pt-12 md:pt-14">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="flex flex-col gap-3 reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <f.icon className="h-6 w-6 text-mint" strokeWidth={1.4} />
              <h3 className="font-sans text-[15px] font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm text-foreground/60 leading-relaxed">{f.text}</p>
              {f.badge && (
                <span className="mt-1 inline-flex w-fit items-center rounded-full border border-mint/40 bg-mint/10 px-3 py-1 font-display text-sm text-mint">
                  {f.badge}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  const items = [
    { name: "Голубев Антон", role: "Клиент", text: "Мне очень понравилось отношение к клиентам, ну и конечно бесплатный концепт сайта я не ожидал)) ставлю 5/5", proof: reviewGolubev.url },
    { name: "Ольга Николаевна", role: "Клиент", text: "Сделал сайт точно по макету, уделив особое внимание фону и визуальным деталям: всё корректно отображается и на ПК, и на смартфоне. Приятно удивили доступные цены и помощь с анализом референсов на старте. Работа выполнена качественно и в срок. Всё супер!", proof: reviewOlga.url },
    { name: "egoraxx", role: "Клиент", text: "Сроки, качество, внимание к деталям — всё на высоте. Определённо лучший дизайнер, с которым я работал.", proof: reviewEgoraxx.url },
  ] as { name: string; role: string; text: string; proof?: string }[];

  const [proofSrc, setProofSrc] = useState<string | null>(null);

  const [page, setPage] = useState(0);
  const perPage = 3;
  const pages = Math.ceil(items.length / perPage);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const visible = isMobile ? items : items.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="reviews" className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={reviewsBg}
          alt=""
          className="w-full h-full object-cover opacity-25"
          loading="lazy"
          width={1600}
          height={900}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_85%)]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <p className="text-xs tracking-[0.2em] text-mint uppercase mb-6 reveal">Отзывы клиентов</p>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-tight mb-12 reveal">
          Что говорят клиенты
        </h2>

        <div className={isMobile ? "flex flex-col gap-5" : "grid md:grid-cols-3 gap-6"}>
          {visible.map((t, i) => (
            <article
              key={`${page}-${i}`}
              className="dark-glass rounded-2xl p-7 relative animate-fade-up flex flex-col"
              style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
            >
              <Quote className="absolute top-5 right-5 h-6 w-6 text-mint/50" />
              <div className="flex items-center gap-3 mb-5">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-mint/40 to-mint/10 flex items-center justify-center text-mint font-semibold shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">{t.name}</div>
                  <div className="text-xs text-foreground/55 truncate">{t.role}</div>
                </div>
              </div>
              <p className="text-sm text-foreground/75 leading-relaxed mb-5">{t.text}</p>
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-mint text-mint" />
                ))}
              </div>
              {t.proof && (
                <button
                  type="button"
                  onClick={() => setProofSrc(t.proof!)}
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg border border-mint/40 bg-mint/10 px-4 py-2 text-xs font-medium text-mint transition hover:bg-mint/20"
                >
                  Посмотреть отзыв
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </article>
          ))}
        </div>

        {!isMobile && pages > 1 && (
          <div className="mt-10 flex justify-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`Страница ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  page === i ? "w-8 bg-mint" : "w-2 bg-foreground/25 hover:bg-foreground/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {proofSrc && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-background/90 backdrop-blur-md p-4 animate-fade-up"
          onClick={() => setProofSrc(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Закрыть"
            className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 text-foreground/80 backdrop-blur-md transition hover:bg-white/10"
            onClick={(e) => { e.stopPropagation(); setProofSrc(null); }}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={proofSrc}
            alt="Отзыв клиента"
            className="max-h-[90vh] max-w-full rounded-xl shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}


/* ---------- CTA (Telegram button instead of form) ---------- */
function CTASection() {
  return (
    <section id="contact" className="py-24 md:py-32 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-mint/10 blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-3xl px-5 md:px-10 text-center">
        <p className="text-xs tracking-[0.2em] text-mint uppercase mb-6 reveal">Свяжитесь со мной</p>
        <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.1] mb-5 reveal">
          Готовы начать проект?
        </h2>
        <p className="text-foreground/70 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto reveal">
          Напишите мне в Telegram — обсудим задачу, пришлю референсы работ и
          подготовлю бесплатный концепт под ваш проект.
        </p>

        <div className="flex justify-center reveal">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-4 rounded-2xl bg-mint pl-7 pr-3 py-3 text-mint-foreground font-medium transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(185,230,179,0.8)] hover:-translate-y-1 tg-glow"
          >
            <span className="absolute inset-0 rounded-2xl bg-mint/40 blur-2xl -z-10 group-hover:bg-mint/60 transition-colors" />
            <div className="flex flex-col items-start leading-tight">
              <span className="text-[11px] uppercase tracking-widest text-mint-foreground/60">Telegram</span>
              <span className="text-base md:text-lg font-semibold">@MatveyVEB</span>
            </div>
            <span className="grid h-12 w-12 md:h-14 md:w-14 place-items-center rounded-xl bg-mint-foreground text-mint transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
              <TelegramIcon className="h-5 w-5 md:h-6 md:w-6" />
            </span>
          </a>
        </div>

        <p className="mt-8 text-xs text-foreground/45 reveal">
          Отвечаю в течение часа · Работаю по всему миру
        </p>
      </div>
    </section>
  );
}

function TelegramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.24 3.64 11.94c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/>
    </svg>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto max-w-7xl px-5 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-foreground/50">
        <div className="font-display italic text-lg text-foreground/80">EMEDY</div>
        <div>© 2026 Все права защищены</div>
        <div className="flex gap-6">
          <a href="#about" className="hover:text-mint transition">Обо мне</a>
          <a href="#reviews" className="hover:text-mint transition">Отзывы</a>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-mint transition">
            Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}
