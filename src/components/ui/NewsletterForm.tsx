"use client";

import { footer } from "@/lib/content";

export function NewsletterForm() {
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => e.preventDefault()}
      aria-label="Inscription newsletter"
    >
      <input
        type="email"
        placeholder={footer.newsletterPlaceholder}
        className="flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-brand-sand focus:outline-none focus:ring-2 focus:ring-brand-sand/30"
        aria-label={footer.newsletterPlaceholder}
      />
      <button
        type="submit"
        className="rounded-lg bg-brand-accent px-4 py-2 text-sm font-semibold text-white transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
      >
        {footer.newsletterButton}
      </button>
    </form>
  );
}
