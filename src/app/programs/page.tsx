import type { Metadata } from "next";
import Link from "next/link";
import { Labs } from "@/components/sections/Labs";
import { Services } from "@/components/sections/Services";
import { philosophy, audiences } from "@/lib/content";
import type { CSSProperties } from "react";

const audienceStyles: Record<string, { icon: string }> = {
  enfants: { icon: "🧒" },
  ados: { icon: "🎓" },
  etudiants: { icon: "📚" },
  "jeunes-adultes": { icon: "💼" },
  ecoles: { icon: "🏫" },
  parents: { icon: "👨‍👩‍👧" },
};

export const metadata: Metadata = {
  title: "Programmes — MARISIKA Lab's",
  description:
    "Découvrez nos 4 laboratoires thématiques, nos ateliers et formations STEM. Biologie, robotique, coding, makerspace. Pour les.",
};

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary py-20 sm:py-28">
        <div className="absolute -top-16 -right-16 size-72 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden />
        <div className="absolute bottom-0 left-0 size-56 rounded-full bg-brand-steel/15 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-sand mb-5">
            Programmes
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Nos programmes</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Laboratoires thématiques, ateliers pratiques et formations STEM pour tous les âges scolaires.
          </p>
        </div>
      </section>

      <Labs compact={false} />
      <Services showFilter showPricing={false} compact={false} />

      {/* Audiences */}
      <section className="bg-brand-muted/40 py-16 sm:py-24" data-reveal="fade-up" data-state="visible">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-brand-copper">Pour qui ?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-brand-muted-text">
            Enfants, adolescents, étudiants, jeunes adultes, écoles et parents.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a, idx) => {
              const style = audienceStyles[a.id] ?? audienceStyles.enfants;
              return (
                <div
                  key={a.id}
                  className="rounded-2xl border border-brand-muted bg-white p-6 shadow-sm"
                  data-reveal="fade-up"
                  data-state="visible"
                  style={{ "--reveal-delay": `${Math.min(idx, 8) * 60}ms` } as CSSProperties}
                >
                  <span className="mb-3 block text-2xl" aria-hidden>{style.icon}</span>
                  <h3 className="font-bold text-brand-primary">{a.label}</h3>
                  {"ages" in a && (
                    <span className="mt-2 inline-block rounded-full bg-brand-primary/10 px-2.5 py-1 text-xs font-semibold text-brand-primary">
                      {a.ages}
                    </span>
                  )}
                  <p className="mt-3 text-sm text-brand-muted-text leading-relaxed">{a.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 sm:py-24" data-reveal="fade-up" data-state="visible">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-brand-copper">{philosophy.title}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.principles.map((p, idx) => (
              <div
                key={p.step}
                className="rounded-2xl border border-brand-muted bg-white p-6 shadow-sm"
                data-reveal="fade-up"
                data-state="visible"
                style={{ "--reveal-delay": `${idx * 70}ms` } as CSSProperties}
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-brand-primary text-lg font-bold text-white" aria-hidden>
                  {p.step}
                </span>
                <h3 className="mt-4 font-bold text-brand-primary">{p.title}</h3>
                <p className="mt-2 text-sm text-brand-muted-text leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-accent to-brand-primary py-16" data-reveal="fade-up" data-state="visible">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_70%)]" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xl font-semibold text-white">Prêt à vous inscrire ou à réserver une visite ?</p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 font-semibold text-brand-primary shadow transition-all hover:shadow-lg hover:scale-105"
            >
              Réserver une visite
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
