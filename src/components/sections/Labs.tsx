import Link from "next/link";
import type { CSSProperties } from "react";
import { labs } from "@/lib/content";

const labStyles: Record<
  string,
  { icon: string; iconBg: string; iconColor: string; borderColor: string; accentBar: string }
> = {
  "bio-chimie": {
    icon: "🧪",
    iconBg: "bg-[#edf7ee]",
    iconColor: "text-[#2e7d32]",
    borderColor: "border-[#a5d6a7]/60",
    accentBar: "bg-brand-accent",
  },
  robotique: {
    icon: "🤖",
    iconBg: "bg-[#e8f1f8]",
    iconColor: "text-brand-primary",
    borderColor: "border-brand-steel/30",
    accentBar: "bg-brand-primary",
  },
  "coding-ai": {
    icon: "💻",
    iconBg: "bg-[#ede9fe]",
    iconColor: "text-[#5b21b6]",
    borderColor: "border-[#c4b5fd]/50",
    accentBar: "bg-[#7c3aed]",
  },
  makerspace: {
    icon: "🔧",
    iconBg: "bg-[#fef3e2]",
    iconColor: "text-brand-copper",
    borderColor: "border-brand-sand/40",
    accentBar: "bg-brand-copper",
  },
};

interface LabsProps {
  compact?: boolean;
}

export function Labs({ compact = false }: LabsProps) {
  const displayLabs = compact ? labs.slice(0, 4) : labs;

  return (
    <section
      className="bg-brand-muted/40 py-20 sm:py-28"
      aria-labelledby="labs-heading"
      data-reveal="fade-up"
      data-state="visible"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-primary mb-4">
            Nos espaces
          </span>
          <h2
            id="labs-heading"
            className="text-3xl font-bold tracking-tight text-brand-copper sm:text-4xl"
          >
            Nos laboratoires
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-muted-text">
            4 salles thématiques, équipées et accessibles à tous les âges scolaires.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayLabs.map((lab, idx) => {
            const style = labStyles[lab.id] ?? labStyles["bio-chimie"];
            return (
              <article
                key={lab.id}
                className={`group relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 ${style.borderColor}`}
                data-reveal="fade-up"
                data-state="visible"
                style={{ "--reveal-delay": `${idx * 80}ms` } as CSSProperties}
              >
                {/* Top accent bar */}
                <div className={`absolute top-0 left-6 right-6 h-0.5 rounded-full ${style.accentBar} opacity-0 group-hover:opacity-100 transition-opacity`} aria-hidden />

                <div className={`mb-4 flex size-12 items-center justify-center rounded-xl text-xl ${style.iconBg} ${style.iconColor}`}>
                  <span aria-hidden>{style.icon}</span>
                </div>

                <h3 className="text-base font-bold text-brand-primary">
                  {lab.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-brand-muted-text leading-relaxed">
                  {lab.description}
                </p>

                <span className="mt-4 inline-block self-start rounded-full bg-brand-primary/10 px-2.5 py-1 text-xs font-semibold text-brand-primary">
                  {lab.ages}
                </span>

                {!compact && (
                  <ul className="mt-3 space-y-1.5">
                    {lab.activities.slice(0, 3).map((a) => (
                      <li key={a} className="flex items-center gap-1.5 text-xs text-brand-muted-text">
                        <span className="size-1 shrink-0 rounded-full bg-brand-steel" aria-hidden />
                        {a}
                      </li>
                    ))}
                  </ul>
                )}

                <Link
                  href="/programs"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  Découvrir
                  <span aria-hidden>→</span>
                </Link>
              </article>
            );
          })}
        </div>

        {compact && (
          <div className="mt-10 text-center">
            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-brand-primary px-5 py-2.5 text-sm font-semibold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              Voir tous les laboratoires →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
