import { useEffect, useState } from "react";
import { Download, Menu, X, ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./ui";
import { PROFILE } from "../data";

const LINKS = [
  { id: "inicio", label: "Início" },
  { id: "projetos", label: "Projetos" },
  { id: "expertises", label: "Expertises" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "sobre", label: "Sobre" },
  { id: "contato", label: "Contato" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          open
            ? "border-b border-white/10 bg-forest"
            : scrolled
              ? "border-b border-line/80 bg-bone/85 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="shell flex h-[70px] items-center justify-between gap-6">
          <Logo dark={open} />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={clsx(
                  "relative rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors",
                  active === link.id
                    ? "text-forest"
                    : "text-muted hover:text-forest"
                )}
              >
                {link.label}
                {active === link.id && (
                  <span className="absolute inset-x-3.5 -bottom-px h-px bg-forest" />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-line bg-paper/60 px-3 py-1.5 xl:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-moss">
                Disponível para projetos
              </span>
            </span>

            <button
              type="button"
              onClick={() => window.print()}
              className={clsx(
                "btn hidden !px-4 !py-2.5 !text-[12px] sm:inline-flex",
                open ? "bg-lime text-forest" : "btn-dark"
              )}
              title="Baixar currículo em PDF"
            >
              <Download className="h-3.5 w-3.5" />
              Baixar CV
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={clsx(
                "flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden",
                open
                  ? "border-white/25 bg-white/10 text-paper"
                  : "border-forest/15 bg-paper/60 text-forest"
              )}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={clsx(
          "fixed inset-0 z-40 bg-forest text-paper transition-all duration-400 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
        aria-hidden={!open}
      >
        <div className="grid-bg-dark flex h-full flex-col justify-between px-6 pb-8 pt-24">
          <nav className="flex flex-col" aria-label="Navegação mobile">
            {LINKS.map((link, i) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-white/10 py-4 text-[26px] font-medium tracking-[-0.02em]"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-lime/60">
                    0{i + 1}
                  </span>
                  {link.label}
                </span>
                <ArrowUpRight className="h-5 w-5 text-lime/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </nav>

          <div className="space-y-5">
            <p className="max-w-xs text-[13px] leading-relaxed text-paper/55">
              {PROFILE.availability}
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.print();
                }}
                className="btn btn-lime flex-1"
              >
                <Download className="h-4 w-4" />
                Baixar CV
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                onClick={() => setOpen(false)}
                className="btn flex-1 border border-white/20 text-paper"
              >
                Falar comigo
              </a>
            </div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-paper/35">
              {PROFILE.location} · {PROFILE.email}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
