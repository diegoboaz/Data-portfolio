import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  ChevronRight,
  Download,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";
import clsx from "clsx";
import { EXPERTISE, SKILL_GROUPS } from "../data";
import { Reveal, SectionHeading } from "./ui";

const ICONS = {
  workflow: Workflow,
  chart: BarChart3,
  server: Server,
} as const;

const PROCESS = [
  {
    n: "01",
    title: "Entender",
    text: "Mapeio a pergunta de negócio antes de tocar no dado.",
  },
  {
    n: "02",
    title: "Estruturar",
    text: "Extraio, trato e modelo com qualidade e rastreabilidade.",
  },
  {
    n: "03",
    title: "Comunicar",
    text: "Traduzo o resultado em painéis e indicadores acionáveis.",
  },
  {
    n: "04",
    title: "Automatizar",
    text: "Deixo a rotina rodando sozinha e monitorável.",
  },
];

export default function Expertise() {
  const [active, setActive] = useState(SKILL_GROUPS[0].id);
  const group = SKILL_GROUPS.find((g) => g.id === active) ?? SKILL_GROUPS[0];

  return (
    <section id="expertises" className="relative py-20 md:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line" />
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Expertises"
            title={
              <>
                Engenharia, dados e{" "}
                <span className="serif-accent text-forest">visão de negócio</span> na mesma
                conversa.
              </>
            }
            lead="Não entrego só um dashboard ou um script. Entrego o caminho completo entre o problema operacional e uma decisão mais informada."
          />
        </Reveal>

        {/* Pillars */}
        <div className="mt-9 grid gap-3 md:grid-cols-3">
          {EXPERTISE.map((area, i) => {
            const Icon = ICONS[area.icon as keyof typeof ICONS];
            return (
              <Reveal key={area.title} delay={i * 80}>
                <article className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-5 transition-all duration-300 hover:-translate-y-1 hover:border-forest/25">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[9px] tracking-[0.14em] text-muted/70">
                      {area.number}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-forest/10 bg-bone text-forest transition-colors duration-300 group-hover:bg-lime group-hover:text-forest">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-5 text-[20px] font-bold leading-tight tracking-[-0.03em] text-ink">
                    {area.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-muted">
                    {area.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1">
                    {area.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-line bg-bone/50 px-1.5 py-1 font-mono text-[8px] uppercase tracking-[0.03em] text-moss"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Skills matrix */}
        <Reveal>
          <div className="relative mt-5 overflow-hidden rounded-[26px] bg-forest text-paper">
            <div className="grid-bg-dark pointer-events-none absolute inset-0 opacity-40" />
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-lime/10 blur-[80px]" />

            <div className="relative flex flex-col gap-4 border-b border-white/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-lime/70">
                  Stack técnica
                </span>
                <h3 className="mt-1.5 text-[22px] font-semibold tracking-[-0.03em] text-paper sm:text-[25px]">
                  Ferramentas que uso para{" "}
                  <span className="serif-accent text-lime">resolver problemas.</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/20 px-3.5 py-2 text-[11px] font-semibold text-paper transition-colors hover:bg-white/10 sm:self-auto"
              >
                <Download className="h-3.5 w-3.5" />
                Baixar currículo
              </button>
            </div>

            <div className="relative grid md:grid-cols-[290px_1fr]">
              {/* tabs */}
              <div className="border-b border-white/10 p-3 md:border-b-0 md:border-r">
                <div className="flex gap-1.5 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0">
                  {SKILL_GROUPS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActive(item.id)}
                      aria-pressed={active === item.id}
                      className={clsx(
                        "flex shrink-0 items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-[12px] font-semibold transition-all md:w-full",
                        active === item.id
                          ? "bg-lime text-forest"
                          : "text-paper/60 hover:bg-white/[0.06] hover:text-paper"
                      )}
                    >
                      <span className="whitespace-nowrap">{item.label}</span>
                      <span className="flex items-center gap-2">
                        <span
                          className={clsx(
                            "font-mono text-[9px]",
                            active === item.id ? "text-forest/50" : "text-paper/30"
                          )}
                        >
                          {item.skills.length}
                        </span>
                        <ChevronRight
                          className={clsx(
                            "hidden h-3.5 w-3.5 md:block",
                            active === item.id ? "opacity-100" : "opacity-0"
                          )}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* content */}
              <div className="flex min-h-[235px] flex-col p-5 sm:p-6">
                <p className="font-serif text-[17px] italic text-lime/80">{group.note}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/12 bg-white/[0.055] px-3 py-1.5 text-[11.5px] font-medium text-paper/85 transition-colors hover:border-lime/40 hover:bg-lime/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-6">
                  <div className="flex items-start gap-2.5 border-t border-white/10 pt-4">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime" />
                    <p className="text-[10.5px] leading-relaxed text-paper/45">
                      <span className="font-semibold text-paper/75">Aprendizado contínuo:</span>{" "}
                      AZ-900, PL-300 e Infraestrutura como Código (Kubernetes e Terraform) em
                      andamento.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Process */}
        <Reveal>
          <div className="mt-12">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="overline text-muted">Como eu trabalho</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted/60">
                do problema à automação
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((step, i) => (
                <div
                  key={step.n}
                  className={clsx(
                    "relative px-0 py-5 sm:px-5 lg:py-6",
                    i > 0 && "border-t border-line sm:border-t-0",
                    i % 2 === 1 && "sm:border-l sm:border-line",
                    i > 1 && "sm:border-t sm:border-line lg:border-t-0",
                    i > 0 && "lg:border-l lg:border-line"
                  )}
                >
                  <span className="font-mono text-[9px] tracking-[0.12em] text-forest/40">
                    {step.n}
                  </span>
                  <h4 className="mt-2 flex items-center gap-1 text-[15px] font-bold tracking-[-0.02em] text-ink">
                    {step.title}
                    {i < PROCESS.length - 1 && (
                      <ArrowUpRight className="h-3 w-3 text-clay/60" />
                    )}
                  </h4>
                  <p className="mt-1 max-w-[210px] text-[11.5px] leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
