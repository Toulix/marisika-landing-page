import Link from "next/link";
import { about, problemMission } from "@/lib/content";

interface AboutSectionProps {
  compact?: boolean;
}

export function AboutSection({ compact = false }: AboutSectionProps) {
  return (
    <section
      className="py-20 sm:py-28"
      aria-labelledby="about-heading"
      data-reveal="fade-up"
      data-state="visible"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`grid gap-12 ${compact ? "" : "lg:grid-cols-2 lg:gap-16 lg:items-start"}`}>
          {/* Left: about text */}
          <div className="max-w-2xl">
            {/* Section label */}
            <span className="inline-block rounded-full bg-brand-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-accent mb-4">
              Qui sommes-nous
            </span>
            <h2
              id="about-heading"
              className="text-3xl font-bold tracking-tight text-brand-copper sm:text-4xl"
            >
              {about.title}
            </h2>
            <p className="mt-6 text-base text-foreground/80 leading-relaxed">
              {about.intro}
            </p>
            <blockquote className="mt-6 border-l-4 border-brand-accent pl-5 italic text-brand-primary font-medium">
              {about.usp}
            </blockquote>
            {!compact && (
              <ul className="mt-8 space-y-3">
                {about.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span
                      className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent"
                      aria-hidden
                    >
                      <svg className="size-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </span>
                    <span className="text-sm text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href={compact ? "/about" : "/programs"}
              className="mt-8 inline-flex items-center gap-1.5 text-brand-accent font-semibold hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              {compact ? "En savoir plus" : "Découvrir les laboratoires"}
              <span aria-hidden>→</span>
            </Link>
          </div>

          {/* Right: problem / mission cards (full view only) */}
          {!compact && (
            <div className="grid gap-6 sm:grid-cols-1">
              {/* Problem card */}
              <div className="rounded-2xl border border-brand-muted bg-brand-muted/60 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-copper/15 text-brand-copper" aria-hidden>
                    <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                    </svg>
                  </span>
                  <h3 className="font-bold text-brand-copper">{problemMission.problem.title}</h3>
                </div>
                <p className="text-sm text-brand-muted-text leading-relaxed">{problemMission.problem.text}</p>
              </div>

              {/* Mission card */}
              <div className="rounded-2xl border border-brand-accent/20 bg-brand-accent/5 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-accent/15 text-brand-accent" aria-hidden>
                    <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                    </svg>
                  </span>
                  <h3 className="font-bold text-brand-primary">{problemMission.mission.title}</h3>
                </div>
                <ul className="space-y-2">
                  {problemMission.mission.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-brand-muted-text">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-accent" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
