import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "Services — MARISIKA Lab's",
  description:
    "Ateliers hebdomadaires, formations STEM, stages vacances, accès makerspace, partenariats écoles, impression 3D. Tarifs et informations.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary py-20 sm:py-28">
        <div className="absolute -top-16 -right-16 size-72 rounded-full bg-brand-copper/10 blur-3xl" aria-hidden />
        <div className="absolute bottom-0 -left-16 size-56 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-sand mb-5">
            Services
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Nos services</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Ateliers, formations, stages vacances, makerspace, partenariats écoles et services techniques.
            Tarifs adaptés au marché malgache.
          </p>
        </div>
      </section>

      <Services showFilter showPricing compact={false} />
    </div>
  );
}
