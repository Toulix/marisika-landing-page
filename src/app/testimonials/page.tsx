import type { Metadata } from "next";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = {
  title: "Témoignages — MARISIKA Lab's",
  description:
    "Témoignages de parents, étudiants et écoles partenaires. Découvrez leur expérience avec MARISIKA Lab's.",
};

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary py-20 sm:py-28">
        <div className="absolute -top-16 -right-16 size-72 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-sand mb-5">
            Témoignages
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Ils nous font confiance</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Ce que disent les parents, les étudiants et nos partenaires écoles.
          </p>
        </div>
      </section>

      <Testimonials compact={false} />
    </div>
  );
}
