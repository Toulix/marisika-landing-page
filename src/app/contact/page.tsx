import type { Metadata } from "next";
import Link from "next/link";
import { footer } from "@/lib/content";
import { ContactForm } from "@/components/sections/ContactForm";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
  title: "Contact — MARISIKA Lab's",
  description:
    "Contactez MARISIKA Lab's à Antananarivo. Formulaire de contact, réservation de visite, partenariats.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-primary py-20 sm:py-28">
        <div className="absolute -top-16 -right-16 size-72 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-sand mb-5">
            Contact
          </span>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Parlons-nous</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Une question ? Envie de réserver une visite ou de devenir partenaire ? Contactez-nous.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-16 sm:py-24" data-reveal="fade-up" data-state="visible">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Info */}
            <div>
              <h2 className="text-2xl font-bold text-brand-copper">Nos coordonnées</h2>
              <p className="mt-3 text-brand-muted-text">Remplissez le formulaire ou utilisez les coordonnées ci-dessous.</p>

              <div className="mt-8 space-y-5">
                {[
                  {
                    icon: (
                      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                      </svg>
                    ),
                    label: footer.location,
                  },
                  {
                    icon: (
                      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                      </svg>
                    ),
                    label: "+261 34 94 262 38",
                  },
                  {
                    icon: (
                      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                      </svg>
                    ),
                    label: "marisikalabs@gmail.com",
                  },
                ].map(({ icon, label }, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary" aria-hidden>{icon}</span>
                    <span className="text-sm text-brand-primary font-medium">{label}</span>
                  </div>
                ))}
              </div>

              <Link
                href="#"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-accent px-6 py-3 font-semibold text-white transition-all hover:opacity-90 shadow-sm hover:shadow-md"
              >
                Réserver une visite
              </Link>
            </div>

            {/* Form */}
            <div>
              <ContactForm />
            </div>
          </div>

          {/* Map placeholder */}
          <div
            className="mt-16 rounded-2xl border border-brand-muted bg-brand-muted/30 p-8"
            data-reveal="fade-up"
            data-state="visible"
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
          >
            <h3 className="font-bold text-brand-primary">Localisation</h3>
            <p className="mt-2 text-sm text-brand-muted-text">Antananarivo, Madagascar — (Carte interactive à intégrer)</p>
            <div className="mt-4 aspect-video rounded-xl bg-brand-muted/60 flex items-center justify-center">
              <span className="text-brand-muted-text text-sm">Carte Google Maps</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
