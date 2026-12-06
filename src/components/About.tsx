import {
  Award,
  BadgeCheck,
  Clock3,
  Cloud,
  GraduationCap,
  Languages,
  MapPin,
  Sparkles,
} from "lucide-react";
import clsx from "clsx";
import { CERTIFICATIONS, PROFILE } from "../data";
import { Reveal, SectionHeading } from "./ui";

const LANGUAGES = [
  { label: "Português", level: "Nativo", dots: 5 },
  { label: "Inglês", level: "Intermediário técnico", dots: 3 },
];

export default function About() {
  return (
    <section id="sobre" className="relative py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Sobre"
            title={
              <>
                Tecnologia com <span className="serif-accent text-forest">contexto</span>, não só
                código.
              </>
            }
            lead="A melhor solução de dados começa entendendo quem vai usá-la. Gosto de estar perto da operação — e de traduzir isso em sistemas simples de manter."
          />
        </Reveal>

        <div className="mt-9 grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8">
          {/* Portrait + facts */}
          <Reveal>
            <div>
              <div className="group relative overflow-hidden rounded-[24px] bg-forest">
                <div className="relative aspect-[4/4.4] w-full overflow-hidden sm:aspect-[4/4] lg:aspect-[4/4.7]">
                  <img
                    src={PROFILE.avatar}
                    alt="Retrato de Diego Boaz"
                    className="h-full w-full object-cover object-[center_30%] saturate-[0.92] transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/25 to-transparent" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-forest/40 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-paper/85 backdrop-blur">
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
                      {PROFILE.location}
                    </span>
                    <h3 className="mt-3 text-[27px] font-semibold leading-none tracking-[-0.04em] text-paper">
                      Diego Boaz
                    </h3>
                    <p className="mt-1.5 font-serif text-[15.5px] italic text-lime/90">
                      Software, dados & decisão.
                    </p>
                  </div>
                </div>
                <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-lime font-serif text-[12px] italic text-forest">
                  DB
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-line bg-paper p-4">
                  <GraduationCap className="h-4 w-4 text-forest" />
                  <p className="mt-2 text-[10.5px] font-bold leading-snug text-ink">
                    Engenharia de Software
                  </p>
                  <p className="mt-0.5 text-[9.5px] text-muted">UNDB · 2020 — 2024</p>
                </div>
                <div className="rounded-xl border border-line bg-paper p-4">
                  <Clock3 className="h-4 w-4 text-forest" />
                  <p className="mt-2 text-[10.5px] font-bold leading-snug text-ink">
                    5+ anos de carreira
                  </p>
                  <p className="mt-0.5 text-[9.5px] text-muted">
                    Dados, BI, infra e software
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Narrative */}
          <Reveal delay={90}>
            <div className="flex h-full flex-col">
              <div className="rounded-2xl border border-line bg-paper p-5 sm:p-7">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  Perfil profissional
                </span>
                <p className="mt-3 text-[16px] leading-[1.7] text-forest/85 sm:text-[17.5px]">
                  Comecei em suporte técnico e desenvolvimento, passei por saúde, logística e setor
                  público, e cheguei à engenharia de dados e ao BI. Essa trajetória me ensinou que{" "}
                  <span className="font-semibold text-ink">
                    tecnologia só resolve quando conversa com a operação
                  </span>
                  .
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  Hoje construo pipelines, automações e dashboards que devolvem tempo ao time e
                  clareza à gestão. Já implantei sistemas em 132 unidades, reduzi downtime em 30% e
                  automatizei 100% de rotinas manuais críticas. Gosto de documentar, treinar
                  pessoas e deixar processos que continuam funcionando depois da entrega.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {[
                    "Olhar analítico",
                    "Autonomia",
                    "Comunicação clara",
                    "Aprendizado contínuo",
                    "Trabalho em equipe",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.04em] text-moss"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-paper p-5">
                  <div className="flex items-center gap-2">
                    <Languages className="h-4 w-4 text-forest" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      Idiomas
                    </span>
                  </div>
                  <div className="mt-3 space-y-3">
                    {LANGUAGES.map((lang) => (
                      <div key={lang.label} className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[11.5px] font-bold text-ink">{lang.label}</p>
                          <p className="text-[9.5px] text-muted">{lang.level}</p>
                        </div>
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className={clsx(
                                "h-1.5 w-1.5 rounded-full",
                                i < lang.dots ? "bg-forest" : "bg-forest/15"
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 border-t border-line pt-2 font-mono text-[8px] uppercase tracking-[0.06em] text-muted/70">
                    Inglês técnico em desenvolvimento contínuo
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-paper p-5">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-clay" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      Onde estou
                    </span>
                  </div>
                  <p className="mt-3 text-[14px] font-bold leading-tight text-ink">
                    São Paulo, SP
                  </p>
                  <p className="mt-1 text-[10.5px] leading-relaxed text-muted">
                    Residente em São Paulo e aberto a modelos híbridos, presenciais na região e
                    oportunidades remotas.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-lime/45 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.06em] text-forest">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-forest" />
                    {PROFILE.availability}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Certifications */}
        <Reveal>
          <div className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  Formação contínua
                </span>
                <h3 className="mt-1.5 text-[22px] font-semibold tracking-[-0.03em] text-ink sm:text-[25px]">
                  Certificações & estudos
                </h3>
              </div>
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                <Cloud className="h-3.5 w-3.5" />
                Azure · Power BI · IaC
              </span>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((cert) => {
                const done = cert.status === "Concluído";
                return (
                  <div
                    key={cert.title}
                    className={clsx(
                      "group flex items-start gap-3 rounded-xl border p-4 transition-colors",
                      done
                        ? "border-line bg-paper hover:border-forest/25"
                        : "border-dashed border-clay/30 bg-clay/[0.035]"
                    )}
                  >
                    <span
                      className={clsx(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                        done ? "bg-bone text-forest" : "bg-clay/10 text-clay"
                      )}
                    >
                      {done ? (
                        <BadgeCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11.5px] font-bold leading-snug text-ink">{cert.title}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[8px] uppercase tracking-[0.05em] text-muted">
                        <span>{cert.issuer}</span>
                        <span className="text-muted/40">·</span>
                        <span>{cert.date}</span>
                      </div>
                      <span
                        className={clsx(
                          "mt-2 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.06em]",
                          done
                            ? "bg-lime/45 text-forest"
                            : "bg-clay/10 text-clay"
                        )}
                      >
                        <Award className="h-2.5 w-2.5" />
                        {cert.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
