import Link from "next/link";
import { cta } from "@/lib/content";

export function CTA() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      aria-labelledby="cta-heading"
      data-reveal="fade-up"
      data-state="visible"
    >
      {/* Background gradient using brand palette */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-accent via-[#3d6b28] to-brand-primary" />

      {/* Decorative circles (PDF style) */}
      <div className="absolute -top-20 -right-20 size-72 rounded-full bg-white/5" aria-hidden />
      <div className="absolute -bottom-16 -left-16 size-56 rounded-full bg-white/5" aria-hidden />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[480px] rounded-full bg-white/[0.03]" aria-hidden />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        {/* Label */}
        <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 mb-6">
          Passez à l&rsquo;action
        </span>

        <h2
          id="cta-heading"
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
        >
          {cta.title}
        </h2>
        <p className="mt-5 text-lg text-white/80">{cta.subtitle}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 font-semibold text-brand-primary shadow-lg transition-all hover:shadow-xl hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
          >
            {cta.register}
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/60 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition-all hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
          >
            {cta.partner}
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/40 bg-transparent px-7 py-3.5 font-semibold text-white/90 transition-all hover:border-white/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
          >
            {cta.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
