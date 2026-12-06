import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Activity,
  Database,
  Workflow,
  CheckCircle2,
  TrendingDown,
  Sparkles,
  Gauge,
} from "lucide-react";
import clsx from "clsx";
import { PROFILE, STATS, TOOLS } from "../data";
import { Reveal } from "./ui";

/* -------------------------------------------------------------------------- */
/*                                   Charts                                   */
/* -------------------------------------------------------------------------- */

function AreaChart() {
  return (
    <svg
      viewBox="0 0 340 104"
      className="h-[104px] w-full"
      role="img"
      aria-label="Tendência positiva da saúde operacional na semana"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c3a2c" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#1c3a2c" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[22, 48, 74].map((y) => (
        <line
          key={y}
          x1="0"
          x2="340"
          y1={y}
          y2={y}
          stroke="#142a20"
          strokeOpacity="0.09"
          strokeDasharray="3 5"
        />
      ))}
      <path
        d="M0 78 C22 74 32 58 54 61 C76 64 88 44 110 48 C132 52 140 66 162 56 C184 46 194 30 216 36 C238 42 248 22 270 28 C292 34 308 17 340 13 L340 104 L0 104 Z"
        fill="url(#areaFill)"
      />
      <path
        d="M0 78 C22 74 32 58 54 61 C76 64 88 44 110 48 C132 52 140 66 162 56 C184 46 194 30 216 36 C238 42 248 22 270 28 C292 34 308 17 340 13"
        fill="none"
        stroke="#1c3a2c"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="340" cy="13" r="4.5" fill="#d7f56d" stroke="#142a20" strokeWidth="2.5" />
    </svg>
  );
}

function Sparkline({ tone = "forest" }: { tone?: "forest" | "lime" }) {
  return (
    <svg viewBox="0 0 80 26" className="h-6 w-20" aria-hidden="true">
      <path
        d="M1 21 C10 18 14 9 23 12 C32 15 36 6 45 8 C54 10 58 3 67 6 C72 7 76 4 79 2"
        fill="none"
        stroke={tone === "forest" ? "#1c3a2c" : "#d7f56d"}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Dashboard mock                               */
/* -------------------------------------------------------------------------- */

const TABS = ["Visão geral", "Pipeline", "Qualidade"] as const;

function Dashboard() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Visão geral");

  return (
    <div className="relative">
      {/* Floating annotation cards */}
      <div className="absolute -right-3 -top-5 z-20 hidden w-[164px] rounded-2xl border border-line bg-paper px-3.5 py-3 shadow-[0_18px_40px_-24px_rgba(20,42,32,0.5)] md:block">
        <div className="flex items-center gap-1.5">
          <TrendingDown className="h-3.5 w-3.5 text-clay" />
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
            Downtime
          </span>
        </div>
        <p className="mt-1 text-[22px] font-extrabold leading-none tracking-[-0.04em] text-ink">
          −30%
        </p>
        <p className="mt-1 text-[10px] leading-tight text-muted">via RCA e planos preventivos</p>
      </div>

      <div className="absolute -bottom-6 -left-4 z-20 hidden items-center gap-2.5 rounded-2xl bg-lime px-4 py-3 shadow-[0_18px_40px_-24px_rgba(20,42,32,0.55)] sm:flex">
        <Sparkles className="h-4 w-4 text-forest" />
        <div>
          <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-forest/65">
            Automação
          </p>
          <p className="text-[15px] font-extrabold leading-tight text-forest">100% do manual</p>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[26px] border border-forest/25 bg-forest p-2 shadow-[0_40px_80px_-46px_rgba(20,42,32,0.65)]">
        {/* window chrome */}
        <div className="flex items-center justify-between px-2.5 pb-2.5 pt-1">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-paper/25" />
            <span className="h-2 w-2 rounded-full bg-paper/25" />
            <span className="h-2 w-2 rounded-full bg-lime" />
          </div>
          <span className="font-mono text-[9px] tracking-[0.08em] text-paper/45">
            boaz / analytics
          </span>
          <div className="flex items-center gap-1.5">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
            <span className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-lime/80">
              live
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-[20px] bg-paper">
          {/* tabs */}
          <div className="flex items-center gap-1 border-b border-line/80 px-3 pt-3">
            {TABS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                aria-pressed={tab === item}
                className={clsx(
                  "relative rounded-t-lg px-2.5 pb-2.5 pt-1 font-mono text-[9px] uppercase tracking-[0.08em] transition-colors sm:text-[9.5px]",
                  tab === item
                    ? "text-forest"
                    : "text-muted/70 hover:text-forest"
                )}
              >
                {item}
                {tab === item && (
                  <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-forest" />
                )}
              </button>
            ))}
          </div>

          <div className="p-3.5 sm:p-4">
            {tab === "Visão geral" && (
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Activity className="h-3 w-3 text-forest/60" />
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
                        Saúde da operação
                      </span>
                    </div>
                    <div className="mt-1 flex items-end gap-2">
                      <p className="text-[38px] font-extrabold leading-none tracking-[-0.055em] text-ink sm:text-[44px]">
                        94,2<span className="text-[22px]">%</span>
                      </p>
                      <span className="mb-1 inline-flex items-center gap-0.5 rounded-full bg-lime/60 px-1.5 py-0.5 text-[9px] font-bold text-forest">
                        <ArrowUpRight className="h-2.5 w-2.5" />
                        4,8%
                      </span>
                    </div>
                    <p className="mt-1 text-[10px] text-muted">Últimos 7 dias · meta operacional 90%</p>
                  </div>
                  <div className="hidden flex-col items-end gap-1 sm:flex">
                    <span className="rounded-full border border-line px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                      7 dias
                    </span>
                    <Sparkline />
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-line/70 bg-[#f7f5ee] p-2.5">
                  <AreaChart />
                  <div className="mt-1 flex justify-between font-mono text-[8px] text-muted/70">
                    {["seg", "ter", "qua", "qui", "sex", "sáb", "dom"].map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {[
                    { label: "Uptime", value: "99,9%", tone: "bg-emerald-500" },
                    { label: "ETL / dia", value: "12", tone: "bg-forest" },
                    { label: "Qualidade", value: "99,1%", tone: "bg-lime" },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-line/70 bg-paper px-2.5 py-2"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className={clsx("h-1.5 w-1.5 rounded-full", kpi.tone)} />
                        <span className="font-mono text-[7.5px] uppercase tracking-[0.06em] text-muted">
                          {kpi.label}
                        </span>
                      </div>
                      <p className="mt-1 text-[15px] font-extrabold leading-none tracking-[-0.03em] text-ink">
                        {kpi.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "Pipeline" && (
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Workflow className="h-3.5 w-3.5 text-forest/60" />
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
                      Pipeline ETL
                    </span>
                  </div>
                  <span className="rounded-full bg-lime/60 px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.08em] text-forest">
                    saudável
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-1 rounded-xl border border-line/70 bg-[#f7f5ee] px-2.5 py-4 sm:px-3">
                  {[
                    { icon: Database, label: "Fontes" },
                    { icon: Workflow, label: "Python" },
                    { icon: Gauge, label: "SQL" },
                    { icon: Activity, label: "Power BI" },
                  ].map((step, i, arr) => (
                    <div key={step.label} className="flex flex-1 items-center">
                      <div className="flex flex-col items-center gap-1.5">
                        <span
                          className={clsx(
                            "flex h-8 w-8 items-center justify-center rounded-lg border text-forest sm:h-9 sm:w-9",
                            i === arr.length - 1
                              ? "border-forest bg-lime"
                              : "border-forest/15 bg-paper"
                          )}
                        >
                          <step.icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-mono text-[7.5px] uppercase tracking-[0.04em] text-muted">
                          {step.label}
                        </span>
                      </div>
                      {i < arr.length - 1 && (
                        <svg viewBox="0 0 40 6" className="mx-0.5 h-2 flex-1" aria-hidden="true">
                          <line
                            x1="0"
                            y1="3"
                            x2="40"
                            y2="3"
                            stroke="#1c3a2c"
                            strokeOpacity="0.4"
                            strokeWidth="1.4"
                            className="flow-line"
                          />
                        </svg>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {[
                    { label: "Registros", value: "1,2M" },
                    { label: "Execuções", value: "24/24" },
                    { label: "Falhas", value: "0" },
                  ].map((k) => (
                    <div
                      key={k.label}
                      className="rounded-xl border border-line/70 bg-paper px-2.5 py-2"
                    >
                      <p className="font-mono text-[7.5px] uppercase tracking-[0.06em] text-muted">
                        {k.label}
                      </p>
                      <p className="mt-1 text-[15px] font-extrabold leading-none text-ink">
                        {k.value}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-2 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  última carga concluída · há 4 min
                </p>
              </div>
            )}

            {tab === "Qualidade" && (
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-forest/60" />
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted">
                        Qualidade de dados
                      </span>
                    </div>
                    <p className="mt-1.5 text-[34px] font-extrabold leading-none tracking-[-0.05em] text-ink">
                      99,1<span className="text-[20px]">%</span>
                    </p>
                    <p className="mt-1 text-[10px] text-muted">score geral da base monitorada</p>
                  </div>
                  <div className="relative h-[62px] w-[62px]">
                    <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
                      <circle cx="32" cy="32" r="26" fill="none" stroke="#e3dfd3" strokeWidth="6" />
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        fill="none"
                        stroke="#1c3a2c"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray="161.8"
                        strokeDashoffset="14.5"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-forest">
                      98
                    </span>
                  </div>
                </div>

                <div className="mt-3 space-y-2.5">
                  {[
                    { label: "Completude", value: 98 },
                    { label: "Integridade", value: 99 },
                    { label: "Atualização", value: 100 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                        <span>{item.label}</span>
                        <span className="text-forest">{item.value}%</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-bone-deep">
                        <div
                          className="h-full rounded-full bg-forest"
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-lime/35 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.06em] text-forest">
                  <CheckCircle2 className="h-3 w-3" />
                  validações automáticas ativas
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
          painel ilustrativo · stack real de trabalho
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-forest" />
          Power BI · Python · SQL
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    Hero                                    */
/* -------------------------------------------------------------------------- */

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-[110px] md:pt-[136px]">
      <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_0%,black_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute -right-40 -top-24 h-[520px] w-[520px] rounded-full bg-lime/20 blur-[110px]" />
      <div className="pointer-events-none absolute -left-48 top-72 h-[420px] w-[420px] rounded-full bg-forest/5 blur-[100px]" />

      <div className="shell relative">
        <div className="grid items-center gap-14 pb-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:pb-20">
          {/* Copy */}
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-forest/15 bg-paper/70 py-1.5 pl-2 pr-3.5 backdrop-blur">
                <span className="relative flex h-4 w-4 items-center justify-center rounded-full bg-lime">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-forest" />
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-forest">
                  {PROFILE.location}
                  <span className="mx-1.5 text-forest/30">/</span>
                  {PROFILE.notice}
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-[clamp(2.85rem,6.4vw,5.15rem)] font-semibold leading-[0.93] tracking-[-0.055em] text-ink">
                Do dado bruto
                <br />
                à{" "}
                <span className="relative inline-block font-serif font-normal italic tracking-[-0.02em] text-forest">
                  decisão.
                  <svg
                    className="absolute -bottom-2 left-0 h-3 w-full text-lime"
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 8 C40 3 80 3 110 6 C140 9 175 4 198 6"
                      stroke="currentColor"
                      strokeWidth="5"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-7 max-w-[490px] text-[14.5px] leading-[1.75] text-muted sm:text-[15.5px]">
                Sou <strong className="font-semibold text-ink">Diego Boaz</strong>, engenheiro de
                software e dados. Há mais de 5 anos conecto engenharia, BI e automação para
                transformar operações complexas em informação confiável — e informação em ação.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#projetos" className="btn btn-dark">
                  Explorar projetos
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#contato" className="btn btn-outline">
                  Falar comigo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ml-1 hidden items-center gap-2 text-[12px] font-semibold text-muted transition-colors hover:text-forest sm:inline-flex"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.18c0 .3.2.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                  @diegoboaz
                </a>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-forest" />
                  Python · SQL · Power BI
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-forest" />
                  ETL & pipelines
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1 w-1 rounded-full bg-forest" />
                  Docker · Linux
                </span>
              </div>
            </Reveal>
          </div>

          {/* Dashboard */}
          <Reveal delay={180} className="lg:pl-2">
            <div className="float-slow mx-auto max-w-[500px] lg:max-w-none">
              <Dashboard />
            </div>
          </Reveal>
        </div>

        {/* Impact band */}
        <div className="grid grid-cols-2 border-y border-line md:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 70}
              className={clsx(
                "px-1 py-6 md:px-6 md:py-7",
                i !== 0 && "md:border-l md:border-line",
                i % 2 !== 0 && "border-l border-line",
                i > 1 && "border-t border-line md:border-t-0"
              )}
            >
              <p className="text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.045em] text-forest">
                {stat.value}
              </p>
              <p className="mt-2 max-w-[150px] text-[11px] leading-snug text-muted">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Tools marquee */}
      <div className="marquee mt-9 overflow-hidden border-y border-line/70 bg-paper/40 py-3.5">
        <div className="marquee-track">
          {[0, 1].map((rep) => (
            <div key={rep} className="flex items-center" aria-hidden={rep === 1}>
              {TOOLS.map((tool) => (
                <span
                  key={`${rep}-${tool}`}
                  className="flex items-center gap-5 px-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-moss"
                >
                  {tool}
                  <span className="h-1 w-1 rounded-full bg-forest/25" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
