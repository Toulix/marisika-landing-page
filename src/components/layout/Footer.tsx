import Link from "next/link";
import Image from "next/image";
import { footer } from "@/lib/content";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

export function Footer() {
  return (
    <footer className="bg-brand-primary text-white" aria-label="Pied de page">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/marisika-logo.png"
                alt="MARISIKA Lab's"
                width={56}
                height={56}
                className="rounded-full border-2 border-white/20 object-cover"
              />
              <span className="flex flex-col leading-tight">
                <span className="text-xl font-bold text-white tracking-wide">MARISIKA</span>
                <span className="text-sm font-semibold text-brand-sand tracking-widest uppercase">Lab&rsquo;S</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm text-white/70 leading-relaxed">
              {footer.description}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-sand">
              <svg className="size-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              {footer.location}
            </p>
            {/* Social links placeholder */}
            <div className="mt-6 flex gap-3">
              <a href="https://www.marisikalabs.com" target="_blank" rel="noopener noreferrer" className="flex size-9 items-center justify-center rounded-full bg-white/10 text-white/70 hover:bg-brand-accent hover:text-white transition-colors" aria-label="Site web">
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wider">Navigation</h3>
            <ul className="mt-5 space-y-3">
              {footer.nav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 hover:text-brand-sand transition-colors focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-white text-sm uppercase tracking-wider">{footer.newsletter}</h3>
            <p className="mt-2 text-sm text-white/60">Actualités, nouveaux ateliers et événements.</p>
            <div className="mt-4">
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <span>© {new Date().getFullYear()} MARISIKA Lab&rsquo;S · Antananarivo, Madagascar</span>
          <span className="text-xs">www.marisikalabs.com</span>
        </div>
      </div>
    </footer>
  );
}
