import type { Metadata } from "next";
import Link from "next/link";
import {
  about,
  problemMission,
  philosophy,
  impact,
  whyUs,
} from "@/lib/content";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
  title: "À propos — MARISIKA Lab's",
  description:
    "Découvrez l'origine du projet, notre mission, nos valeurs et notre philosophie éducative. Le premier polylaboratoire STEM de Madagascar.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary py-20 sm:py-28">
        <div className="absolute -top-20 -right-20 size-80 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden />
        <div className="absolute bottom-0 left-0 size-64 rounded-full bg-brand-steel/15 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-sand mb-5">
            À propos
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Notre vision
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Un lieu où les jeunes Malgaches peuvent expérimenter, inventer et se
            former aux sciences et technologies du futur.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="py-16 sm:py-24" data-reveal="fade-up" data-state="visible">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-copper">{about.title}</h2>
          <p className="mt-6 text-base text-foreground/80 leading-relaxed max-w-3xl">{about.intro}</p>
          <blockquote className="mt-6 max-w-2xl border-l-4 border-brand-accent pl-5 italic text-brand-primary font-medium">
            {about.usp}
          </blockquote>
          <ul className="mt-8 space-y-3">
            {about.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-accent/15 text-brand-accent" aria-hidden>
                  <svg className="size-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </span>
                <span className="text-sm text-foreground/80">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Problem & Mission */}
      <section className="bg-brand-muted/50 py-16 sm:py-24" data-reveal="fade-up" data-state="visible">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-brand-muted bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex size-9 items-center justify-center rounded-xl bg-brand-copper/15 text-brand-copper" aria-hidden>
                  <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                  </svg>
                </span>
                <h2 className="text-xl font-bold text-brand-copper">{problemMission.problem.title}</h2>
              </div>
              <p className="text-sm text-brand-muted-text leading-relaxed">{problemMission.problem.text}</p>
            </div>
            <div className="rounded-2xl border border-brand-accent/20 bg-brand-accent/5 p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex size-9 items-center justify-center rounded-xl bg-brand-accent/15 text-brand-accent" aria-hidden>
                  <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                </span>
                <h2 className="text-xl font-bold text-brand-primary">{problemMission.mission.title}</h2>
              </div>
              <ul className="space-y-3">
                {problemMission.mission.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-brand-muted-text">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-accent" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 sm:py-24" data-reveal="fade-up" data-state="visible">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-brand-copper">{philosophy.title}</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {philosophy.principles.map((p, idx) => (
              <div
                key={p.step}
                className="flex gap-5 rounded-2xl border border-brand-muted bg-white p-6 shadow-sm"
                data-reveal="fade-up"
                data-state="visible"
                style={{ "--reveal-delay": `${idx * 80}ms` } as CSSProperties}
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-lg font-bold text-white" aria-hidden>
                  {p.step}
                </span>
                <div>
                  <h3 className="font-bold text-brand-primary">{p.title}</h3>
                  <p className="mt-2 text-sm text-brand-muted-text leading-relaxed">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-brand-muted/40 py-16 sm:py-24" data-reveal="fade-up" data-state="visible">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-brand-copper">Nos valeurs</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item, idx) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-xl border border-brand-muted bg-white p-5 shadow-sm"
                data-reveal="fade-up"
                data-state="visible"
                style={{ "--reveal-delay": `${Math.min(idx, 8) * 60}ms` } as CSSProperties}
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-accent/15 text-brand-accent font-bold" aria-hidden>✓</span>
                <span className="text-sm font-medium text-brand-primary">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-16 sm:py-24" data-reveal="fade-up" data-state="visible">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-brand-copper">{impact.title}</h2>
          <ul className="mx-auto mt-10 max-w-2xl space-y-3">
            {impact.goals.map((g, idx) => (
              <li
                key={g}
                className="flex items-start gap-3 rounded-xl bg-brand-muted/40 px-5 py-4 text-sm"
                data-reveal="fade-up"
                data-state="visible"
                style={{ "--reveal-delay": `${Math.min(idx, 10) * 45}ms` } as CSSProperties}
              >
                <span className="mt-1 size-2 shrink-0 rounded-full bg-brand-accent" aria-hidden />
                <span className="text-brand-primary font-medium">{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-accent to-brand-primary py-16" data-reveal="fade-up" data-state="visible">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_70%)]" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xl font-semibold text-white">Prêt à rejoindre l&apos;aventure ?</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-brand-primary shadow transition-all hover:shadow-lg hover:scale-105">
              Nous contacter
            </Link>
            <Link href="/programs" className="inline-flex items-center justify-center rounded-full border-2 border-white/60 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/20">
              Découvrir nos programmes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
