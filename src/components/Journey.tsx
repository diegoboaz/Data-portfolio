import { useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Download,
  MapPin,
  Plus,
  Minus,
} from "lucide-react";
import clsx from "clsx";
import { EXPERIENCE, PROFILE, STATS } from "../data";
import { GitHubIcon, LinkedInIcon, Reveal, SectionHeading } from "./ui";

export default function Journey() {
  const [expanded, setExpanded] = useState<string[]>(["Assaí Atacadista"]);
  const [showAll, setShowAll] = useState(false);

  const toggle = (company: string) =>
    setExpanded((prev) =>
      prev.includes(company) ? prev.filter((c) => c !== company) : [...prev, company]
    );

  const visible = showAll ? EXPERIENCE : EXPERIENCE.slice(0, 4);

  return (
    <section id="trajetoria" className="relative bg-paper/50 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.45] [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]" />
      <div className="shell relative">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Trajetória"
            title={
              <>
                Experiência construída em{" "}
                <span className="serif-accent text-forest">operações reais.</span>
              </>
            }
            lead="Varejo, logística, setor público e saúde. Contextos diferentes, uma mesma abordagem: entender o processo, organizar a informação e entregar resultado."
          />
        </Reveal>

        <div className="mt-9 grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
          {/* Side card */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl bg-forest p-6 text-paper">
                <div className="grid-bg-dark absolute inset-0 opacity-40" />
                <div className="relative">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-lime" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-lime/80">
                      Resumo profissional
                    </span>
                  </div>
                  <p className="mt-4 font-serif text-[25px] italic leading-[1.15] text-paper">
                    5+ anos conectando engenharia, dados e operação.
                  </p>
                  <p className="mt-3 text-[11.5px] leading-relaxed text-paper/55">
                    Histórico de implantação de sistemas em larga escala, redução de downtime e
                    automação de rotinas manuais. Perfil analítico, orientado a resultados e à
                    decisão baseada em dados.
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                    {STATS.slice(1).map((stat) => (
                      <div key={stat.label}>
                        <p className="text-[18px] font-semibold leading-none tracking-[-0.03em] text-lime">
                          {stat.value}
                        </p>
                        <p className="mt-1.5 text-[8.5px] leading-tight text-paper/45">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="btn btn-lime w-full !py-2.5 !text-[11.5px]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Baixar CV em PDF
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 py-2 text-[10.5px] font-semibold text-paper/85 transition-colors hover:bg-white/10"
                      >
                        <LinkedInIcon className="h-3 w-3" />
                        LinkedIn
                      </a>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 py-2 text-[10.5px] font-semibold text-paper/85 transition-colors hover:bg-white/10"
                      >
                        <GitHubIcon className="h-3 w-3" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-line bg-paper p-4">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
                <div>
                  <p className="text-[11.5px] font-bold text-ink">{PROFILE.location}</p>
                  <p className="mt-0.5 text-[10.5px] leading-relaxed text-muted">
                    Disponível para oportunidades presenciais em São Paulo ou remotas.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Timeline */}
          <div>
            <div className="relative border-l border-forest/15 pl-5 sm:pl-7">
              {visible.map((job, i) => {
                const isOpen = expanded.includes(job.company);
                return (
                  <Reveal key={job.company} delay={Math.min(i * 45, 180)}>
                    <div className="relative pb-7">
                      <span
                        className={clsx(
                          "absolute -left-[27px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-paper sm:-left-[35px]",
                          i === 0 ? "bg-forest" : "bg-forest/30"
                        )}
                      >
                        {i === 0 && <span className="h-1 w-1 rounded-full bg-lime" />}
                      </span>

                      <div
                        className={clsx(
                          "rounded-xl border p-4 transition-colors sm:p-5",
                          i === 0
                            ? "border-forest/20 bg-paper shadow-[0_20px_40px_-36px_rgba(20,42,32,0.6)]"
                            : "border-transparent hover:border-line hover:bg-paper/60"
                        )}
                      >
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                            {job.period}
                          </span>
                          {i === 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-lime/60 px-2 py-0.5 font-mono text-[7.5px] font-bold uppercase tracking-[0.08em] text-forest">
                              <BadgeCheck className="h-2.5 w-2.5" />
                              mais recente
                            </span>
                          )}
                        </div>

                        <div className="mt-2 flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3 className="text-[17px] font-bold leading-tight tracking-[-0.025em] text-ink">
                              {job.company}
                            </h3>
                            <p className="mt-0.5 text-[12px] font-medium text-forest/75">
                              {job.role}
                            </p>
                          </div>
                          <span className="flex items-center gap-1 pt-1 font-mono text-[8px] uppercase tracking-[0.06em] text-muted/70">
                            <MapPin className="h-2.5 w-2.5" />
                            {job.location}
                          </span>
                        </div>

                        <p className="mt-2 font-serif text-[14.5px] italic leading-snug text-moss">
                          {job.summary}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          {job.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded border border-line bg-bone/60 px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.03em] text-moss"
                            >
                              {tag}
                            </span>
                          ))}
                          <button
                            type="button"
                            onClick={() => toggle(job.company)}
                            aria-expanded={isOpen}
                            className="ml-auto inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[9.5px] font-bold text-forest transition-colors hover:border-forest/40"
                          >
                            {isOpen ? (
                              <>
                                Ocultar <Minus className="h-2.5 w-2.5" />
                              </>
                            ) : (
                              <>
                                Detalhes <Plus className="h-2.5 w-2.5" />
                              </>
                            )}
                          </button>
                        </div>

                        <div
                          className={clsx(
                            "grid transition-all duration-300",
                            isOpen
                              ? "mt-3 grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          )}
                        >
                          <ul className="space-y-1.5 overflow-hidden">
                            {job.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex gap-2 text-[11.5px] leading-relaxed text-muted"
                              >
                                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-forest/45" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-3">
              {EXPERIENCE.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-paper px-4 py-2 text-[11px] font-bold text-forest transition-colors hover:bg-forest hover:text-paper"
                >
                  {showAll ? "Mostrar menos" : `Ver todas as ${EXPERIENCE.length} experiências`}
                  <Plus
                    className={clsx(
                      "h-3 w-3 transition-transform",
                      showAll && "rotate-45"
                    )}
                  />
                </button>
              )}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="link-underline text-[11.5px] font-bold text-forest"
              >
                Trajetória completa no LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
