"use client";

import { ageFilterOptions } from "@/lib/content";

type AgeValue = (typeof ageFilterOptions)[number]["value"];

interface AgeFilterProps {
  value: AgeValue;
  onChange: (value: AgeValue) => void;
}

export function AgeFilter({ value, onChange }: AgeFilterProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filtrer par âge"
    >
      {ageFilterOptions.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
            value === opt.value
              ? "bg-brand-primary text-white shadow-sm"
              : "bg-brand-muted text-brand-muted-text hover:bg-brand-primary/10 hover:text-brand-primary"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
