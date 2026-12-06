import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import clsx from "clsx";
import { PROFILE } from "../data";
import { CopyEmail, GitHubIcon, LinkedInIcon, Logo, Reveal } from "./ui";

const CHANNELS = [
  {
    icon: Mail,
    label: "E-mail",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    hint: "Para propostas e conversas",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: PROFILE.phone,
    href: `https://wa.me/${PROFILE.phoneHref}?text=${encodeURIComponent(
      "Olá, Diego! Vi seu portfólio e gostaria de conversar."
    )}`,
    hint: "Resposta rápida",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: PROFILE.phone,
    href: `tel:+${PROFILE.phoneHref}`,
    hint: "São Paulo, SP",
  },
];

const INPUT_CLASS =
  "w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[12.5px] text-ink placeholder:text-muted/50 transition-colors focus:border-forest/50 focus:outline-none focus:ring-2 focus:ring-lime/60";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Informe seu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Informe um e-mail válido.";
    if (form.message.trim().length < 10) next.message = "Conte um pouco mais (mín. 10 caracteres).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = encodeURIComponent(
      `Contato via portfólio — ${form.name}${form.company ? ` (${form.company})` : ""}`
    );
    const body = encodeURIComponent(
      `Olá, Diego!\n\n${form.message}\n\n—\n${form.name}\n${form.email}${
        form.company ? `\n${form.company}` : ""
      }`
    );
    setSent(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const copyMessage = async () => {
    const text = `Olá, Diego! Vi seu portfólio e gostaria de conversar.`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard indisponível */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contato" className="relative pb-6 pt-6 md:pb-10">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-forest px-5 py-9 text-paper sm:px-8 sm:py-11 md:px-10">
            <div className="grid-bg-dark pointer-events-none absolute inset-0 opacity-50" />
            <div className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-lime/10 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-clay/15 blur-[100px]" />

            <div className="relative grid gap-9 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
              <div>
                <div className="flex items-center gap-3">
                  <span className="overline text-lime/80">05 / Contato</span>
                  <span className="h-px flex-1 bg-white/15" />
                  <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-paper/40">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
                    disponível
                  </span>
                </div>

                <h2 className="mt-6 text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                  Tem um desafio de dados?{" "}
                  <span className="serif-accent text-lime">Vamos conversar.</span>
                </h2>

                <p className="mt-5 max-w-md text-[13px] leading-relaxed text-paper/60">
                  Estou aberto a oportunidades em engenharia de dados, BI e análise — e a projetos
                  freelance de dashboards, automação e estruturação de dados. Me conte o contexto;
                  eu respondo com o próximo passo.
                </p>

                <div className="mt-7 grid gap-2 sm:grid-cols-2">
                  {CHANNELS.map((channel) => (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.label === "E-mail" ? undefined : "_blank"}
                      rel={channel.label === "E-mail" ? undefined : "noreferrer noopener"}
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3 transition-colors hover:border-lime/30 hover:bg-white/[0.07]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime/15 text-lime">
                        <channel.icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[7.5px] uppercase tracking-[0.14em] text-paper/40">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block truncate text-[11.5px] font-semibold text-paper/90">
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-paper/30 transition-all group-hover:-translate-y-0.5 group-hover:text-lime" />
                    </a>
                  ))}

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3 transition-colors hover:border-lime/30 hover:bg-white/[0.07]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime/15 text-lime">
                      <LinkedInIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[7.5px] uppercase tracking-[0.14em] text-paper/40">
                        LinkedIn
                      </span>
                      <span className="mt-0.5 block truncate text-[11.5px] font-semibold text-paper/90">
                        /in/diegoboaz
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-paper/30 transition-all group-hover:-translate-y-0.5 group-hover:text-lime" />
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                  <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-paper/45">
                    <MapPin className="h-3 w-3 text-lime/70" />
                    {PROFILE.location}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-paper/45">
                    <Sparkles className="h-3 w-3 text-lime/70" />
                    resposta em até 1 dia útil
                  </span>
                  <button
                    type="button"
                    onClick={copyMessage}
                    className="ml-auto inline-flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.06em] text-lime/80 transition-colors hover:text-lime"
                  >
                    {copied ? <CheckCircle2 className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied ? "texto copiado" : "copiar mensagem"}
                  </button>
                </div>
              </div>

              {/* Form */}
              <div className="rounded-2xl border border-white/10 bg-paper p-4 text-ink sm:p-5">
                {sent ? (
                  <div className="flex h-full min-h-[330px] flex-col items-center justify-center px-2 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime">
                      <CheckCircle2 className="h-6 w-6 text-forest" />
                    </span>
                    <h3 className="mt-4 text-[20px] font-bold tracking-[-0.03em] text-ink">
                      Mensagem pronta, {form.name.split(" ")[0]}!
                    </h3>
                    <p className="mt-2 max-w-[280px] text-[12px] leading-relaxed text-muted">
                      Abri seu aplicativo de e-mail com a mensagem preenchida. Se não abriu, pode
                      falar comigo diretamente pelos canais ao lado.
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="btn btn-dark !py-2.5 !text-[11.5px]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {PROFILE.email}
                      </a>
                      <a
                        href={`https://wa.me/${PROFILE.phoneHref}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="btn btn-outline !py-2.5 !text-[11.5px]"
                      >
                        WhatsApp
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setForm({ name: "", email: "", company: "", message: "" });
                      }}
                      className="mt-4 font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted underline-offset-4 hover:underline"
                    >
                      Escrever outra mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
                        Envie uma mensagem
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.06em] text-moss">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        online
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[18px] font-bold tracking-[-0.03em] text-ink">
                      Vamos começar pelo contexto.
                    </h3>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1 block font-mono text-[8px] uppercase tracking-[0.1em] text-muted"
                        >
                          Nome *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          value={form.name}
                          onChange={(e) => update("name", e.target.value)}
                          placeholder="Seu nome"
                          aria-invalid={Boolean(errors.name)}
                          className={clsx(INPUT_CLASS, errors.name && "border-clay/60")}
                        />
                        {errors.name && (
                          <p className="mt-1 text-[9px] text-clay">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1 block font-mono text-[8px] uppercase tracking-[0.1em] text-muted"
                        >
                          E-mail *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => update("email", e.target.value)}
                          placeholder="voce@empresa.com"
                          aria-invalid={Boolean(errors.email)}
                          className={clsx(INPUT_CLASS, errors.email && "border-clay/60")}
                        />
                        {errors.email && (
                          <p className="mt-1 text-[9px] text-clay">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="mt-3">
                      <label
                        htmlFor="contact-company"
                        className="mb-1 block font-mono text-[8px] uppercase tracking-[0.1em] text-muted"
                      >
                        Empresa / cargo
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        value={form.company}
                        onChange={(e) => update("company", e.target.value)}
                        placeholder="Opcional"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="mt-3">
                      <label
                        htmlFor="contact-message"
                        className="mb-1 block font-mono text-[8px] uppercase tracking-[0.1em] text-muted"
                      >
                        Mensagem *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                        placeholder="Conte sobre a vaga, o projeto ou o desafio de dados..."
                        aria-invalid={Boolean(errors.message)}
                        className={clsx(
                          INPUT_CLASS,
                          "resize-none",
                          errors.message && "border-clay/60"
                        )}
                      />
                      {errors.message && (
                        <p className="mt-1 text-[9px] text-clay">{errors.message}</p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <CopyEmail
                        email={PROFILE.email}
                        label="Copiar e-mail"
                        className="font-mono text-[8.5px] uppercase tracking-[0.06em] text-muted transition-colors hover:text-forest"
                      />
                      <button type="submit" className="btn btn-dark !py-2.5 !text-[11.5px]">
                        Enviar mensagem
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-3 border-t border-line pt-2.5 text-[8.5px] leading-relaxed text-muted/70">
                      Ao enviar, seu aplicativo de e-mail será aberto com a mensagem pronta. Nenhum
                      dado é armazenado neste site.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Footer                                   */
/* -------------------------------------------------------------------------- */

export function Footer() {
  const links = [
    { label: "Início", href: "#inicio" },
    { label: "Projetos", href: "#projetos" },
    { label: "Expertises", href: "#expertises" },
    { label: "Trajetória", href: "#trajetoria" },
    { label: "Sobre", href: "#sobre" },
  ];

  return (
    <footer className="pb-8 pt-10">
      <div className="shell">
        <div className="flex flex-col gap-6 border-t border-line pt-7 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-5">
            <Logo />
            <span className="hidden h-7 w-px bg-line sm:block" />
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
              {PROFILE.shortRole}
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="Rodapé">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-semibold text-muted transition-colors hover:text-forest"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub de Diego Boaz"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-forest hover:bg-forest hover:text-paper"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn de Diego Boaz"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-forest hover:bg-forest hover:text-paper"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Enviar e-mail para Diego Boaz"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-forest hover:bg-forest hover:text-paper"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Voltar ao topo"
              className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-forest text-lime transition-transform hover:-translate-y-0.5"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-2 border-t border-line/70 pt-4 font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Diego Boaz · São Paulo, SP</p>
          <p className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-lime" />
            Projetado e desenvolvido com React, TypeScript & dados
            <ArrowRight className="h-2.5 w-2.5" />
          </p>
        </div>
      </div>
    </footer>
  );
}
