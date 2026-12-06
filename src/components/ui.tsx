import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import clsx from "clsx";

/* ---------------- Reveal on scroll ---------------- */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={clsx("reveal", visible && "is-visible", className)}
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------------- Brand icons ---------------- */
export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.18c0 .3.2.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/* ---------------- Logo ---------------- */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a
      href="#inicio"
      className="group inline-flex items-center gap-2.5"
      aria-label="Diego Boaz — início"
    >
      <span
        className={clsx(
          "flex h-9 w-9 items-center justify-center rounded-[11px] border font-serif text-[15px] leading-none transition-transform duration-300 group-hover:-rotate-6",
          dark
            ? "border-white/15 bg-lime text-forest"
            : "border-forest/15 bg-forest text-lime"
        )}
      >
        DB
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={clsx(
            "text-[13.5px] font-extrabold tracking-[-0.01em]",
            dark ? "text-paper" : "text-ink"
          )}
        >
          Diego Boaz
        </span>
        <span
          className={clsx(
            "mt-1 font-mono text-[8.5px] uppercase tracking-[0.16em]",
            dark ? "text-paper/50" : "text-muted"
          )}
        >
          Software · Data
        </span>
      </span>
    </a>
  );
}

/* ---------------- Section heading ---------------- */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  dark = false,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="pt-2">
      <div
        className={clsx(
          "flex items-center justify-between border-t pt-4",
          dark ? "border-white/15" : "border-line"
        )}
      >
        <span
          className={clsx(
            "overline",
            dark ? "text-lime/80" : "text-muted"
          )}
        >
          {index} <span className="opacity-40">/</span> {eyebrow}
        </span>
        <span
          className={clsx(
            "hidden h-1.5 w-1.5 rounded-full sm:block",
            dark ? "bg-lime" : "bg-forest/30"
          )}
        />
      </div>
      <div className="mt-7 grid items-end gap-x-12 gap-y-5 md:grid-cols-[1.35fr_0.65fr]">
        <h2
          className={clsx(
            "text-[clamp(2.15rem,4.4vw,3.6rem)] font-semibold leading-[0.99] tracking-[-0.04em]",
            dark ? "text-paper" : "text-ink"
          )}
        >
          {title}
        </h2>
        {lead ? (
          <p
            className={clsx(
              "max-w-md text-[14px] leading-relaxed md:justify-self-end md:pb-1.5",
              dark ? "text-paper/60" : "text-muted"
            )}
          >
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/* ---------------- Copy email button ---------------- */
export function CopyEmail({
  email,
  className,
  label = "Copiar e-mail",
}: {
  email: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const input = document.createElement("textarea");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={clsx(
        "group inline-flex items-center gap-1.5 text-left transition-colors",
        className
      )}
      aria-live="polite"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0 opacity-60 transition-opacity group-hover:opacity-100" />
      )}
      <span>{copied ? "Copiado!" : label}</span>
    </button>
  );
}

/* ---------------- Small arrow link ---------------- */
export function ArrowLink({
  href,
  children,
  dark = false,
  className,
  external = false,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      className={clsx(
        "link-underline text-[13px] font-bold",
        dark
          ? "text-lime"
          : "text-forest hover:text-forest",
        className
      )}
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  );
}
