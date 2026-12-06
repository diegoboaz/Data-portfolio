import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Layers,
  Plane,
  X,
} from "lucide-react";
import clsx from "clsx";
import { FILTERS, PROFILE, PROJECTS, type Project, type ProjectCategory } from "../data";
import { GitHubIcon, Reveal, SectionHeading } from "./ui";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  Python: "#3572a5",
  PHP: "#4f5d95",
  JavaScript: "#e3c94e",
};

/* -------------------------------------------------------------------------- */
/*                              Project artwork                               */
/* -------------------------------------------------------------------------- */

function Artwork({ project }: { project: Project }) {
  const { visual } = project;

  if (visual === "table") {
    return (
      <div className="dot-bg relative h-full w-full bg-[#ece8dc]">
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="w-full max-w-[240px] overflow-hidden rounded-xl border border-forest/10 bg-paper shadow-sm">
            <div className="flex items-center justify-between border-b border-line bg-bone/60 px-3 py-1.5">
              <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-muted">
                planilha.xlsx
              </span>
              <span className="rounded-full bg-lime px-1.5 py-0.5 font-mono text-[6.5px] font-bold uppercase text-forest">
                → csv
              </span>
            </div>
            <div className="grid grid-cols-4 gap-px bg-line/60">
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  className={clsx(
                    "h-5 bg-paper",
                    i < 4 && "bg-bone/80",
                    i % 5 === 0 && i > 4 && "bg-lime/40"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual === "trend") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-forest">
        <div className="grid-bg-dark absolute inset-0 opacity-60" />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="w-full max-w-[235px] rounded-xl border border-white/12 bg-white/[0.06] p-3 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-paper/50">
                preço médio
              </span>
              <span className="rounded-full bg-lime/20 px-1.5 py-0.5 font-mono text-[6.5px] uppercase text-lime">
                −4,2%
              </span>
            </div>
            <p className="mt-1 text-[20px] font-bold leading-none text-paper">R$ 27,90</p>
            <svg viewBox="0 0 200 52" className="mt-2 h-[52px] w-full" aria-hidden="true">
              <path
                d="M0 42 C20 40 30 22 50 27 C70 32 82 14 102 18 C122 22 132 34 152 24 C172 14 184 8 200 10"
                fill="none"
                stroke="#d7f56d"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="200" cy="10" r="3" fill="#d7f56d" />
            </svg>
            <div className="mt-1 flex justify-between font-mono text-[6.5px] uppercase text-paper/35">
              <span>jan</span>
              <span>mar</span>
              <span>mai</span>
              <span>jul</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual === "boxes") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#e6ddce]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="absolute -left-12 -top-4 w-[130px] rotate-[-7deg] rounded-lg border border-forest/10 bg-paper p-2.5 shadow-sm">
              <p className="font-mono text-[6.5px] uppercase tracking-[0.1em] text-muted">lote 024</p>
              <div className="mt-1.5 h-1 w-14 rounded-full bg-forest/15" />
              <div className="mt-1 h-1 w-9 rounded-full bg-forest/10" />
              <span className="mt-2 inline-block rounded-sm bg-lime/70 px-1.5 py-0.5 font-mono text-[6px] font-bold text-forest">
                vence em 3 dias
              </span>
            </div>
            <div className="ml-8 mt-6 w-[140px] rotate-[3deg] rounded-lg border border-forest/10 bg-paper p-2.5 shadow-sm">
              <p className="font-mono text-[6.5px] uppercase tracking-[0.1em] text-muted">lote 031</p>
              <div className="mt-1.5 h-1 w-16 rounded-full bg-forest/15" />
              <div className="mt-1 h-1 w-10 rounded-full bg-forest/10" />
              <span className="mt-2 inline-block rounded-sm bg-forest/10 px-1.5 py-0.5 font-mono text-[6px] font-bold text-forest">
                em dia · 18 un.
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual === "kanban") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#e8e6dc]">
        <div className="absolute inset-x-6 bottom-0 top-7 flex items-start gap-2">
          {[
            { title: "A fazer", widths: ["w-12", "w-8"] },
            { title: "Em curso", widths: ["w-14"] },
            { title: "Feito", widths: ["w-10", "w-9"] },
          ].map((col, ci) => (
            <div
              key={col.title}
              className={clsx(
                "flex-1 rounded-t-lg border border-b-0 border-forest/10 bg-paper p-1.5",
                ci === 1 && "mt-3"
              )}
            >
              <p className="font-mono text-[6px] uppercase tracking-[0.08em] text-muted">
                {col.title}
              </p>
              <div className="mt-1.5 space-y-1">
                {col.widths.map((w, i) => (
                  <div key={i} className="rounded-[3px] border border-forest/10 bg-bone/60 p-1">
                    <div className={clsx("h-[3px] rounded-full bg-forest/25", w)} />
                    <div className="mt-1 h-[2px] w-5 rounded-full bg-forest/10" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual === "check") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-lime-soft">
        <div className="absolute inset-0 flex items-center justify-center px-8">
          <div className="w-full max-w-[210px] rounded-xl border border-forest/10 bg-paper p-3">
            {[true, true, false].map((done, i) => (
              <div
                key={i}
                className={clsx(
                  "flex items-center gap-2 py-1.5",
                  i !== 2 && "border-b border-line/60"
                )}
              >
                <span
                  className={clsx(
                    "flex h-3.5 w-3.5 items-center justify-center rounded-[4px] border",
                    done ? "border-forest bg-forest" : "border-forest/25 bg-paper"
                  )}
                >
                  {done && <Check className="h-2 w-2 text-lime" strokeWidth={3} />}
                </span>
                <span
                  className={clsx(
                    "font-mono text-[7px]",
                    done ? "text-muted line-through" : "text-forest"
                  )}
                >
                  tarefa {i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (visual === "py") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-forest">
        <div className="grid-bg-dark absolute inset-0 opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center px-7">
          <div className="w-full max-w-[230px] rounded-xl border border-white/12 bg-[#0c1a13] p-3 font-mono text-[7.5px] leading-relaxed">
            <div className="mb-2 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-lime/70" />
              <span className="ml-1 text-[6px] uppercase tracking-[0.1em] text-paper/35">
                game.py
              </span>
            </div>
            <p className="text-paper/45">
              <span className="text-lime">import</span> random
            </p>
            <p className="mt-1 text-paper/45">
              <span className="text-lime">while</span> tentativas:
            </p>
            <p className="pl-3 text-paper/30">palpite = input(...)</p>
            <p className="text-[7px] text-paper/25"># lógica · laços · decisão</p>
          </div>
        </div>
      </div>
    );
  }

  if (visual === "browser") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#eae6db]">
        <div className="absolute inset-0 flex items-end justify-center px-7 pt-6">
          <div className="w-full max-w-[220px] rounded-t-lg border border-b-0 border-forest/10 bg-paper p-2.5 shadow-sm">
            <div className="flex items-center gap-1 border-b border-line pb-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-forest/15" />
              <span className="h-1.5 w-1.5 rounded-full bg-forest/15" />
              <span className="ml-1 flex-1 rounded-sm bg-bone px-1.5 py-0.5 font-mono text-[5.5px] text-muted">
                diegoboaz.dev
              </span>
            </div>
            <div className="mt-2 grid grid-cols-[1.3fr_0.7fr] gap-2">
              <div>
                <div className="h-1.5 w-16 rounded-full bg-forest/70" />
                <div className="mt-1 h-1.5 w-10 rounded-full bg-forest/40" />
                <div className="mt-1.5 h-1 w-full rounded-full bg-forest/10" />
                <div className="mt-0.5 h-1 w-3/4 rounded-full bg-forest/10" />
                <div className="mt-1.5 h-3 w-12 rounded-full bg-lime" />
              </div>
              <div className="rounded-md bg-forest/90 p-1.5">
                <div className="h-1 w-6 rounded-full bg-lime/70" />
                <div className="mt-1 h-3 w-full rounded-sm bg-white/10" />
                <div className="mt-1 h-1 w-4 rounded-full bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // fallback: radar
  return (
    <div className="relative h-full w-full bg-forest">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-28 w-28 rounded-full border border-lime/25">
          <div className="absolute inset-4 rounded-full border border-lime/20" />
          <div className="absolute inset-8 rounded-full border border-lime/15" />
          <Plane className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 text-lime" />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Featured AeroFly                              */
/* -------------------------------------------------------------------------- */

function AeroFlyVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e2118] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-paper/45">
          Malha aérea · Brasil
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-lime/25 bg-lime/10 px-2 py-0.5">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
          <span className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-lime">live</span>
        </span>
      </div>

      <div className="relative mt-2 h-[170px] sm:h-[190px]">
        <div className="absolute inset-0">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 rounded-full border border-lime/15"
              style={{
                width: `${44 + i * 40}px`,
                height: `${44 + i * 40}px`,
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}
          <div className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 bg-lime/10" />
          <div className="absolute left-1/2 top-1/2 h-full w-px -translate-x-1/2 -translate-y-1/2 bg-lime/10" />

          <svg viewBox="0 0 300 190" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path
              d="M55 120 Q110 30 245 58"
              fill="none"
              stroke="#d7f56d"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <path
              d="M55 120 Q150 150 235 118"
              fill="none"
              stroke="#d7f56d"
              strokeOpacity="0.3"
              strokeWidth="1.2"
            />
            <path
              d="M98 70 Q160 96 235 118"
              fill="none"
              stroke="#d7f56d"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            {[
              { x: 55, y: 120, label: "GRU" },
              { x: 98, y: 70, label: "BSB" },
              { x: 245, y: 58, label: "REC" },
              { x: 235, y: 118, label: "SSA" },
            ].map((point) => (
              <g key={point.label}>
                <circle cx={point.x} cy={point.y} r="7" fill="#d7f56d" fillOpacity="0.14" />
                <circle cx={point.x} cy={point.y} r="2.6" fill="#d7f56d" />
                <text
                  x={point.x + 9}
                  y={point.y + 3}
                  fill="#fbfaf5"
                  fillOpacity="0.6"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {point.label}
                </text>
              </g>
            ))}
          </svg>

          <Plane className="absolute left-[41%] top-[33%] h-4 w-4 rotate-[24deg] text-lime" />
          <Plane className="absolute left-[68%] top-[48%] h-3.5 w-3.5 rotate-[70deg] text-lime/70" />
        </div>
      </div>

      <div className="relative mt-2 grid grid-cols-3 gap-2">
        {[
          { label: "voos do dia", value: "1.482" },
          { label: "pontualidade", value: "87,3%" },
          { label: "cancelamentos", value: "2,4%" },
        ].map((kpi) => (
          <div key={kpi.label} className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1.5">
            <p className="font-mono text-[7px] uppercase tracking-[0.06em] text-paper/40">
              {kpi.label}
            </p>
            <p className="mt-1 text-[13px] font-bold leading-none text-paper">{kpi.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeaturedProject({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <Reveal>
      <article className="relative overflow-hidden rounded-[26px] bg-forest p-5 text-paper sm:p-7 lg:p-9">
        <div className="grid-bg-dark pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-lime/10 blur-[80px]" />

        <div className="relative grid gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-[8.5px] font-bold uppercase tracking-[0.12em] text-forest">
                ★ Case em destaque
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-paper/40">
                {project.year} · Projeto pessoal
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <h3 className="text-[clamp(2.2rem,4vw,3.2rem)] font-semibold leading-none tracking-[-0.045em]">
                AeroFly
              </h3>
              <span className="hidden h-px flex-1 bg-white/15 sm:block" />
            </div>
            <p className="mt-2 font-serif text-[19px] italic text-lime/90 sm:text-[21px]">
              {project.tagline}
            </p>

            <p className="mt-4 max-w-[480px] text-[13px] leading-relaxed text-paper/60 sm:text-[13.5px]">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.05em] text-paper/65"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-lime !py-2.5 !text-[12px]"
              >
                <GitHubIcon className="h-4 w-4" />
                Ver no GitHub
              </a>
              <button
                type="button"
                onClick={onOpen}
                className="btn border border-white/20 !py-2.5 !text-[12px] text-paper hover:bg-white/10"
              >
                Ler o case completo
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div>
            <AeroFlyVisual />
            <div className="mt-3 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-paper/35">
              <span>dashboard operacional</span>
              <span className="flex items-center gap-1">
                <Layers className="h-3 w-3" /> ETL + BI
              </span>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Project card                                 */
/* -------------------------------------------------------------------------- */

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_24px_44px_-32px_rgba(20,42,32,0.45)]">
      <div className="relative h-[152px] shrink-0 overflow-hidden">
        <Artwork project={project} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-forest/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3">
          <span className="rounded-full bg-paper/95 px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.08em] text-forest shadow-sm backdrop-blur">
            {project.categories[0]}
          </span>
          <span className="rounded-full border border-white/20 bg-forest/50 px-2 py-1 font-mono text-[7.5px] tracking-[0.06em] text-paper backdrop-blur">
            {project.year}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4.5 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">
              {String(index).padStart(2, "0")} — repositório
            </span>
            <h3 className="mt-1 text-[19px] font-bold leading-tight tracking-[-0.025em] text-ink">
              {project.name}
            </h3>
          </div>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Abrir ${project.name} no GitHub`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-forest hover:bg-forest hover:text-paper"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <p className="mt-2 text-[12.5px] font-medium leading-snug text-forest/80">
          {project.tagline}
        </p>
        <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-auto">
          <div className="mt-4 flex flex-wrap gap-1">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded border border-line bg-bone/50 px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.04em] text-moss"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 3 && (
              <span className="px-1 py-0.5 font-mono text-[7.5px] text-muted">
                +{project.stack.length - 3}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-line/80 pt-3">
            <span className="flex items-center gap-1.5 font-mono text-[8.5px] text-muted">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: LANG_COLORS[project.language] ?? "#476052" }}
              />
              {project.language}
            </span>
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-1 text-[10.5px] font-bold text-forest transition-all hover:gap-1.5"
            >
              Ver case
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Project modal                                 */
/* -------------------------------------------------------------------------- */

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-forest/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[26px] border border-line bg-paper sm:rounded-[26px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative shrink-0 overflow-hidden bg-forest px-5 pb-5 pt-5 text-paper sm:px-7 sm:pt-6">
          <div className="grid-bg-dark absolute inset-0 opacity-40" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-forest">
                  {project.categories[0]}
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-paper/40">
                  {project.year} · repositório público
                </span>
              </div>
              <h3
                id="project-modal-title"
                className="mt-3 text-[26px] font-semibold leading-none tracking-[-0.035em] sm:text-[32px]"
              >
                {project.name}
              </h3>
              <p className="mt-2 font-serif text-[17px] italic text-lime/90">{project.tagline}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do projeto"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-paper/80 transition-colors hover:bg-white/10 hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-7">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
                O contexto
              </h4>
              <p className="mt-2 text-[12.5px] leading-relaxed text-forest/80">
                {project.details.context}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
                A abordagem
              </h4>
              <p className="mt-2 text-[12.5px] leading-relaxed text-forest/80">
                {project.details.approach}
              </p>
            </div>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h4 className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
                O que foi construído
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.details.deliverables.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[12.5px] leading-snug text-forest/85">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-lime">
                      <Check className="h-2.5 w-2.5 text-forest" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
                Competências demonstradas
              </h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.details.demonstrates.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-forest/15 bg-bone/60 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.03em] text-moss"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <h4 className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted">
                Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-line bg-paper px-2 py-1 font-mono text-[8.5px] text-forest/75"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[290px] text-[10.5px] leading-relaxed text-muted">
              Projeto pessoal e repositório público. Código, commits e evolução disponíveis no
              GitHub.
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={onClose} className="btn btn-outline !py-2.5 !text-[11.5px]">
                Fechar
              </button>
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-dark !py-2.5 !text-[11.5px]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Abrir repositório
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Main section                                */
/* -------------------------------------------------------------------------- */

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Todos");
  const [selected, setSelected] = useState<Project | null>(null);

  const featured = PROJECTS.find((p) => p.featured)!;
  const showFeatured =
    filter === "Todos" || featured.categories.includes(filter as ProjectCategory);

  const list = useMemo(
    () =>
      PROJECTS.filter((p) => !p.featured).filter(
        (p) => filter === "Todos" || p.categories.includes(filter as ProjectCategory)
      ),
    [filter]
  );

  const countFor = (f: (typeof FILTERS)[number]) =>
    f === "Todos"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(f as ProjectCategory)).length;

  return (
    <section id="projetos" className="relative py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Projetos"
            title={
              <>
                Projetos que colocam{" "}
                <span className="serif-accent text-forest">dados</span> em movimento.
              </>
            }
            lead="Uma seleção do que construo no GitHub — do pipeline ao painel. Projetos reais, decisões reais e código aberto para inspecionar."
          />
        </Reveal>

        <div className="mt-9 flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filtrar projetos">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={clsx(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all",
                  filter === f
                    ? "border-forest bg-forest text-paper"
                    : "border-line bg-paper/50 text-muted hover:border-forest/30 hover:text-forest"
                )}
              >
                {f}
                <span
                  className={clsx(
                    "font-mono text-[8px]",
                    filter === f ? "text-lime" : "text-muted/60"
                  )}
                >
                  {countFor(f)}
                </span>
              </button>
            ))}
          </div>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="link-underline shrink-0 text-[11.5px] font-bold text-forest"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            Todos os repositórios
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {showFeatured && (
          <div className="mt-8">
            <FeaturedProject project={featured} onOpen={() => setSelected(featured)} />
          </div>
        )}

        {list.length > 0 ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((project, i) => (
              <Reveal key={project.id} delay={Math.min(i * 55, 280)}>
                <ProjectCard
                  project={project}
                  index={PROJECTS.indexOf(project) + 1}
                  onOpen={() => setSelected(project)}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          !showFeatured && (
            <div className="mt-8 rounded-2xl border border-dashed border-forest/20 bg-paper/50 px-6 py-14 text-center">
              <p className="font-serif text-2xl italic text-forest">Nenhum projeto neste filtro.</p>
              <p className="mt-2 text-[12px] text-muted">
                Selecione outra categoria para explorar os repositórios.
              </p>
            </div>
          )
        )}

        <Reveal>
          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-paper/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="text-[13px] font-semibold text-ink">
                Projetos pessoais em evolução contínua
              </p>
              <p className="mt-1 max-w-lg text-[11.5px] leading-relaxed text-muted">
                Cada repositório é um laboratório de aprendizado aplicado: ETL, visualização de
                dados, automação e desenvolvimento web. O próximo pode ser construído com o seu
                time.
              </p>
            </div>
            <a href="#contato" className="btn btn-dark shrink-0 !py-2.5 !text-[11.5px]">
              Conversar sobre um projeto
              <ArrowRightIcon />
            </a>
          </div>
        </Reveal>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function ArrowRightIcon() {
  return <ArrowUpRight className="h-3.5 w-3.5" />;
}
