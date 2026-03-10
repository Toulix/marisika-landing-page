import { testimonials } from "@/lib/content";
import Link from "next/link";
import type { CSSProperties } from "react";

interface TestimonialsProps {
  compact?: boolean;
}

export function Testimonials({ compact = false }: TestimonialsProps) {
  const displayTestimonials = compact ? testimonials.slice(0, 3) : testimonials;

  return (
    <section
      className="bg-brand-primary py-20 sm:py-28"
      aria-labelledby="testimonials-heading"
      data-reveal="fade-up"
      data-state="visible"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-sand mb-4">
            Témoignages
          </span>
          <h2
            id="testimonials-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            {compact ? "Ils nous font confiance" : "Ils nous font confiance"}
          </h2>
          {!compact && (
            <p className="mx-auto mt-4 max-w-2xl text-white/60">
              Parents, étudiants et partenaires écoles.
            </p>
          )}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {displayTestimonials.map((t, idx) => (
            <blockquote
              key={t.name}
              className="relative flex flex-col rounded-2xl bg-white/8 border border-white/10 p-6 backdrop-blur"
              data-reveal="fade-up"
              data-state="visible"
              style={{ "--reveal-delay": `${idx * 80}ms` } as CSSProperties}
            >
              {/* Stars */}
              <div className="mb-3 text-brand-sand text-sm" aria-label="5 étoiles">★★★★★</div>

              {/* Opening quote */}
              <span className="absolute top-4 right-5 text-5xl font-serif leading-none text-white/10 select-none" aria-hidden>&rdquo;</span>

              <p className="flex-1 text-sm leading-relaxed text-white/80">
                {t.quote}
              </p>

              <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-accent to-brand-steel text-xs font-bold text-white">
                  {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <cite className="not-italic text-sm font-semibold text-white">{t.name}</cite>
                  <span className="block text-xs text-white/50">{t.role}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        {compact && (
          <div className="mt-10 text-center">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Voir tous les témoignages →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
