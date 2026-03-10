import { hero } from "@/lib/content";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Étudiante observant au microscope dans un laboratoire"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={75}
        />
      </div>

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-brand-primary/75" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0e3d54]/60 via-transparent to-[#4a7a96]/20" />
      {/* Decorative circles matching PDF style */}
      <div className="absolute -top-24 -right-24 size-96 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden />
      <div className="absolute top-1/2 -left-32 size-64 rounded-full bg-brand-copper/15 blur-3xl" aria-hidden />

      {/* Smooth bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 sm:h-52"
        style={{
          background:
            "linear-gradient(to top, var(--background) 0%, color-mix(in srgb, var(--background) 85%, transparent) 25%, color-mix(in srgb, var(--background) 50%, transparent) 55%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-44">
        <div className="grid items-center gap-12 lg:grid-cols-5">
          {/* Text */}
          <div className="lg:col-span-3">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur mb-6">
              <span className="size-1.5 rounded-full bg-brand-sand" aria-hidden />
              Premier polylaboratoire STEM de Madagascar
            </span>

            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-white drop-shadow sm:text-5xl lg:text-6xl"
            >
              {hero.headline}
            </h1>

            {/* Tagline from PDF */}
            <p className="mt-4 text-base font-medium text-brand-sand/90 italic sm:text-lg">
              &ldquo;Jeunesse passionnée par la science aujourd&rsquo;hui, pour construire Madagascar demain&rdquo;
            </p>

            <p className="mt-5 max-w-xl text-lg text-white/85">
              {hero.subheadline}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/programs" variant="primary">
                {hero.ctaPrimary}
              </Button>
              <Button href="/contact" variant="secondary">
                {hero.ctaSecondary}
              </Button>
            </div>
          </div>

          {/* Floating image cards */}
          <div className="hidden lg:col-span-2 lg:block">
            <div className="relative mx-auto h-[420px] w-full max-w-sm">
              <div className="hero-card absolute left-0 top-0 h-44 w-56 rotate-[-4deg] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20 transition-transform duration-300 hover:rotate-0 hover:scale-105">
                <Image src="/images/hero-coding.jpg" alt="Session de programmation" fill className="object-cover" sizes="224px" />
              </div>
              <div className="hero-card absolute right-0 top-14 h-44 w-56 rotate-3 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20 transition-transform duration-300 hover:rotate-0 hover:scale-105">
                <Image src="/images/hero-science.jpg" alt="Expérience scientifique" fill className="object-cover" sizes="224px" />
              </div>
              <div className="hero-card absolute bottom-0 left-8 h-48 w-60 rotate-1 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20 transition-transform duration-300 hover:rotate-0 hover:scale-105">
                <Image src="/images/hero-robotics.jpg" alt="Atelier de robotique" fill className="object-cover" sizes="240px" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
