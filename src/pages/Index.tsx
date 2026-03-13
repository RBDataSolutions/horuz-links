import { useEffect, useRef, useState, useCallback, type FormEvent } from "react";
import { ArrowUpRight, User, Mail, Building2, MessageSquare, Send } from "lucide-react";

// ─── Data ────────────────────────────────────────────────────
const services = [
  {
    title: "Rankings Jurídicos",
    description: "Posicionamento nos principais rankings internacionais",
    image: "/assets/services/rankings.webp",
    href: "https://site.endmkt.com/rankings",
    delay: 0,
  },
  {
    title: "Redes Sociais",
    description: "Gestão estratégica de presença digital",
    image: "/assets/services/redes-sociais.webp",
    href: "https://site.endmkt.com/redes-sociais",
    delay: 0.1,
  },
  {
    title: "Branding & Design",
    description: "Identidade visual e posicionamento de marca",
    image: "/assets/services/branding.webp",
    href: "https://site.endmkt.com/branding-design",
    delay: 0.2,
  },
  {
    title: "Comunicação",
    description: "Assessoria de imprensa e PR jurídico",
    image: "/assets/services/comunicacao.webp",
    href: "https://site.endmkt.com/comunicacao",
    delay: 0.3,
  },
  {
    title: "Tecnologia",
    description: "Sites e softwares sob medida para o jurídico",
    image: "/assets/services/tecnologia.webp",
    href: "https://site.endmkt.com/tecnologia",
    delay: 0.4,
  },
  {
    title: "Desenvolvimento de Negócios",
    description: "Estratégias para captação e retenção de clientes",
    image: "/assets/services/dev-negocios.webp",
    href: "https://site.endmkt.com/desenvolvimento-negocios",
    delay: 0.5,
  },
];

const rankings = [
  { name: "Chambers and Partners", image: "/assets/rankings/chambers.webp" },
  { name: "The Legal 500", image: "/assets/rankings/legal500.webp" },
  { name: "Leaders League", image: "/assets/rankings/leaders-league.webp" },
  { name: "IFLR1000", image: "/assets/rankings/iflr.webp" },
  { name: "IP STARS", image: "/assets/rankings/ipstars.webp" },
  { name: "ITR World Tax", image: "/assets/rankings/itr-world.webp" },
  { name: "Latin Lawyer", image: "/assets/rankings/latin-lawyer.webp" },
  { name: "Lexology Index", image: "/assets/rankings/lexology.webp" },
];

// ─── Component ───────────────────────────────────────────────
const Index = () => {
  const [cookieVisible, setCookieVisible] = useState(false);
  const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle");
  const parallaxRef = useRef<HTMLDivElement>(null);

  // Scroll animations via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.style.animationDelay || "0s";
            const ms = parseFloat(delay) * 1000;
            setTimeout(() => el.classList.add("is-visible"), ms);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );

    document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Parallax
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (parallaxRef.current) {
            parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cookie banner
  useEffect(() => {
    const accepted = localStorage.getItem("cookies-accepted");
    if (!accepted) {
      setTimeout(() => setCookieVisible(true), 500);
    }
  }, []);

  const closeCookieBanner = useCallback(() => {
    setCookieVisible(false);
    localStorage.setItem("cookies-accepted", "true");
  }, []);

  // Form submit
  const handleSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("loading");
    setTimeout(() => {
      setFormState("success");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setFormState("idle"), 3000);
    }, 1500);
  }, []);

  return (
    <>
      {/* Cookie Banner */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 transition-transform duration-500"
        style={{ transform: cookieVisible ? "translateY(0)" : "translateY(100%)" }}
      >
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 w-full"
          style={{ background: "rgb(206, 16, 86)" }}
        >
          <p className="font-body text-sm text-white leading-relaxed">
            Utilizamos cookies para melhorar sua experiência. Ao continuar, você concorda com nossa{" "}
            <a className="underline text-black hover:text-black/70 transition-colors" href="#">
              Política de Privacidade
            </a>
            .
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={closeCookieBanner}
              className="font-display font-bold text-sm px-5 py-2.5 border border-white text-white bg-transparent hover:bg-white/10 transition-colors rounded-sm"
            >
              Rejeitar
            </button>
            <button
              onClick={closeCookieBanner}
              className="font-display font-bold text-sm px-6 py-2.5 bg-black text-white border border-primary hover:bg-black/80 transition-colors rounded-sm"
            >
              Entendido
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[360px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden" id="parallax-bg" ref={parallaxRef}>
          <img
            src="/assets/hero-fallback.webp"
            alt=""
            className="absolute inset-0 w-full h-[130%] object-cover"
          />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-[130%] object-cover"
          >
            <source src="/videos/animate.mp4" type="video/mp4" />
          </video>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgb(0,0,0) 0%, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.7) 100%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80 pointer-events-none" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center">
          <img
            src="/assets/logo-end.webp"
            alt="END Marketing Jurídico"
            className="animate-on-scroll h-16 sm:h-20 drop-shadow-2xl"
          />

          <p
            className="animate-on-scroll text-sm sm:text-base text-muted-foreground max-w-xs leading-relaxed"
            style={{ animationDelay: "0.2s" }}
          >
            A primeira consultoria do Brasil a unir rankings internacionais e tecnologia proprietária para o mercado
            jurídico.
          </p>

          <div className="animate-on-scroll flex items-center gap-3 mt-1" style={{ animationDelay: "0.4s" }}>
            <SocialIcon href="https://www.instagram.com/endmkt.consultoria?igsh=a2Zqa3pwcjM0Y3k2&utm_source=qr" label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://www.facebook.com/profile.php?id=61585545241775" label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </SocialIcon>
            <SocialIcon href="https://www.linkedin.com/company/end-mkt/" label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </SocialIcon>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative z-10 -mt-8 px-4 pb-16 max-w-md mx-auto">
        <h2 className="animate-on-scroll font-display text-xl sm:text-2xl font-extrabold text-foreground text-center mb-5">
          Conheça nossos serviços
        </h2>

        <div className="flex flex-col gap-3">
          {services.map((service) => (
            <a
              key={service.title}
              href={service.href}
              target="_blank"
              rel="noopener noreferrer"
              className="service-card animate-on-scroll group relative overflow-hidden border border-border/60 h-28 sm:h-32 flex items-center transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_-8px_hsl(340_85%_44%_/_0.25)] active:scale-[0.98]"
              style={{ animationDelay: `${service.delay}s` }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${service.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/90 to-card/30 group-hover:from-card/95 group-hover:via-card/75 group-hover:to-transparent transition-colors duration-300" />
              <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex items-center gap-4 w-full px-5 sm:px-6">
                <div className="flex-1 min-w-0">
                  <span className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors block">
                    {service.title}
                  </span>
                  <span className="text-xs sm:text-sm text-muted-foreground leading-relaxed block mt-1">
                    {service.description}
                  </span>
                </div>
                <ArrowUpRight className="text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0 w-5 h-5" />
              </div>
            </a>
          ))}
        </div>

        {/* Rankings Carousel */}
        <div className="animate-on-scroll mt-10" style={{ animationDelay: "0.3s" }}>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-foreground text-center mb-5">
            Rankings Internacionais
          </h2>

          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            <div
              className="flex gap-3 overflow-x-auto py-2"
              style={{ scrollbarWidth: "none" }}
            >
              {[...rankings, ...rankings].map((ranking, i) => (
                <div
                  key={`${ranking.name}-${i}`}
                  className="shrink-0 w-36 sm:w-44 border border-border/40 hover:border-border/80 transition-all duration-300 bg-white/5 flex items-center justify-center p-4 h-20"
                >
                  <img
                    src={ranking.image}
                    alt={ranking.name}
                    className="max-h-full max-w-full object-contain opacity-60 hover:opacity-90 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="animate-on-scroll mt-12" style={{ animationDelay: "0.2s" }}>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-foreground text-center mb-6">
            Fale Conosco
          </h2>

          <div className="relative p-6 sm:p-8 bg-background group/form">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border/60 to-transparent" />
            <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border/60 to-transparent" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

            <form className="space-y-4" onSubmit={handleSubmit}>
              <FormField icon={<User className="w-4 h-4" />}>
                <input
                  type="text"
                  placeholder="Seu nome *"
                  required
                  maxLength={100}
                  className="w-full pl-10 pr-4 py-3 bg-background/50 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </FormField>

              <FormField icon={<Mail className="w-4 h-4" />}>
                <input
                  type="email"
                  placeholder="Seu e-mail *"
                  required
                  maxLength={255}
                  className="w-full pl-10 pr-4 py-3 bg-background/50 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </FormField>

              <FormField icon={<Building2 className="w-4 h-4" />}>
                <input
                  type="text"
                  placeholder="Nome do escritório ou empresa *"
                  required
                  maxLength={200}
                  className="w-full pl-10 pr-4 py-3 bg-background/50 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </FormField>

              <FormField icon={<MessageSquare className="w-4 h-4" />} alignTop>
                <textarea
                  placeholder="Como podemos ajudar? *"
                  rows={4}
                  required
                  maxLength={5000}
                  className="w-full pl-10 pr-4 py-3 bg-background/50 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                />
              </FormField>

              <button
                type="submit"
                disabled={formState !== "idle"}
                className="btn-outline-primary-light w-full py-3 text-sm disabled:opacity-70"
              >
                {formState === "loading" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                    </svg>
                    Enviando...
                  </span>
                ) : formState === "success" ? (
                  <span className="flex items-center justify-center gap-2 text-green-400">
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    Mensagem enviada!
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Enviar Mensagem
                    <Send className="w-4 h-4" />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <p className="animate-on-scroll text-center text-xs text-muted-foreground/40 mt-10">
          © 2026 END MKT. Consultoria de marketing jurídico
        </p>
      </section>
    </>
  );
};

// ─── Helper Components ───────────────────────────────────────
function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="social-icon w-10 h-10 rounded-full flex items-center justify-center border border-border/60 text-muted-foreground transition-all duration-300 hover:text-primary-foreground hover:bg-primary hover:border-primary"
      style={{ backgroundColor: "rgb(17,17,17)" }}
    >
      {children}
    </a>
  );
}

function FormField({
  icon,
  children,
  alignTop,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  alignTop?: boolean;
}) {
  return (
    <div className="relative group">
      <div
        className={`absolute left-3 ${alignTop ? "top-3" : "top-1/2 -translate-y-1/2"} text-muted-foreground group-focus-within:text-primary transition-colors`}
      >
        {icon}
      </div>
      {children}
    </div>
  );
}

export default Index;
