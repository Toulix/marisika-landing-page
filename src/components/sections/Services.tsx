"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { services, ageFilterOptions } from "@/lib/content";
import { AgeFilter } from "@/components/ui/AgeFilter";
import Link from "next/link";

type AgeValue = (typeof ageFilterOptions)[number]["value"];

const serviceIcons: Record<string, { icon: string; bg: string; color: string }> = {
  ateliers:    { icon: "📚", bg: "bg-brand-primary/10", color: "text-brand-primary" },
  formations:  { icon: "🎓", bg: "bg-brand-accent/10",  color: "text-brand-accent"  },
  stages:      { icon: "🏕️", bg: "bg-brand-copper/10",  color: "text-brand-copper"  },
  makerspace:  { icon: "🔧", bg: "bg-brand-steel/10",   color: "text-brand-steel"   },
  ecoles:      { icon: "🏫", bg: "bg-brand-accent/10",  color: "text-brand-accent"  },
  impression3d:{ icon: "🖨️", bg: "bg-brand-copper/10",  color: "text-brand-copper"  },
};

interface ServicesProps {
  showFilter?: boolean;
  showPricing?: boolean;
  compact?: boolean;
}

export function Services({
  showFilter = true,
  showPricing = false,
  compact = false,
}: ServicesProps) {
  const [ageFilter, setAgeFilter] = useState<AgeValue>("all");

  const filteredServices =
    ageFilter === "all"
      ? services
      : services.filter((s) => (s.ageGroups as readonly string[]).includes(ageFilter));

  const displayServices = compact ? filteredServices.slice(0, 6) : filteredServices;

  return (
    <section
      className="py-20 sm:py-28"
      aria-labelledby="services-heading"
      data-reveal="fade-up"
      data-state="visible"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block rounded-full bg-brand-copper/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-copper mb-4">
            Ce que nous proposons
          </span>
          <h2
            id="services-heading"
            className="text-3xl font-bold tracking-tight text-brand-copper sm:text-4xl"
          >
            Programmes & services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-muted-text">
            Ateliers, formations, stages et accès libre.{showFilter && " Filtrez par âge."}
          </p>
        </div>

        {showFilter && (
          <div className="mt-8 flex justify-center">
            <AgeFilter value={ageFilter} onChange={setAgeFilter} />
          </div>
        )}

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayServices.map((service, idx) => {
            const s = serviceIcons[service.id] ?? serviceIcons.ateliers;
            return (
              <article
                key={service.id}
                className="flex flex-col rounded-2xl border border-brand-muted bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
                data-reveal="fade-up"
                data-state="visible"
                style={{ "--reveal-delay": `${Math.min(idx, 8) * 60}ms` } as CSSProperties}
              >
                <div className={`mb-4 flex size-11 items-center justify-center rounded-xl text-xl ${s.bg} ${s.color}`}>
                  <span aria-hidden>{s.icon}</span>
                </div>

                <h3 className="font-bold text-brand-primary">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-brand-muted-text leading-relaxed">
                  {service.description}
                </p>

                {showPricing && (
                  <p className="mt-4 text-sm font-bold text-brand-copper">
                    {"price" in service ? service.price : "Sur devis"}
                  </p>
                )}

                {!showPricing && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.ageGroups.map((age) => {
                      const label = age === "26-35" ? "26 ans et plus" : `${age.replace("-", "–")} ans`;
                      return (
                        <span
                          key={age}
                          className="inline-block rounded-full bg-brand-primary/8 border border-brand-primary/15 px-2.5 py-0.5 text-xs font-semibold text-brand-primary"
                        >
                          {label}
                        </span>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {compact && (
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-brand-accent px-5 py-2.5 text-sm font-semibold text-brand-accent transition-colors hover:bg-brand-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              Voir tous les services et tarifs →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
