import Link from 'next/link';
import { portfolio, site } from '@/data/site';

export function Footer() {
  return (
    <footer
      className="border-t border-[var(--c-line)] pt-16 pb-24 md:pt-24 md:pb-20"
      style={{ paddingInline: 'var(--gutter)' }}
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
            {site.name} · {site.city}
          </p>
          <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-[var(--c-muted)]">
            {site.tagline} Beroperasi {site.studioHours}.
          </p>
          <div className="mt-5 flex flex-wrap gap-6 font-mono-tech text-xs">
            <a
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw inline-flex min-h-[28px] items-center text-[var(--c-fg)]"
            >
              WhatsApp +{site.whatsappNumber}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="link-draw inline-flex min-h-[28px] items-center text-[var(--c-muted)] hover:text-[var(--c-fg)]"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
            Navigasi
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <Link href="/#portofolio" className="link-draw inline-flex min-h-[28px] items-center text-[var(--c-fg)]">
                Galeri Portofolio
              </Link>
            </li>
            <li>
              <Link href="/#layanan" className="link-draw inline-flex min-h-[28px] items-center text-[var(--c-fg)]">
                Paket Layanan
              </Link>
            </li>
            <li>
              <Link href="/#konsultasi" className="link-draw inline-flex min-h-[28px] items-center text-[var(--c-fg)]">
                Konsultasi Proyek
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
            Kolofon Foto (Unsplash Placeholders)
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[var(--c-muted)]">
            Seluruh fotografi demo menggunakan aset berlisensi Unsplash oleh{' '}
            {Array.from(
              new Set([
                site.hero.primaryImage.author,
                site.hero.secondaryImage.author,
                ...portfolio.map((p) => p.author),
              ])
            ).join(', ')}.
          </p>
        </div>
      </div>

      {/* Architectural Finale Wordmark */}
      <div className="mt-16 border-t border-[var(--c-line)] pt-8">
        <p
          className="font-display font-bold tracking-[-0.045em] leading-[0.86] uppercase text-[var(--c-fg)]"
          style={{ fontSize: 'clamp(3rem, 11vw, 10.5rem)' }}
        >
          Ruang Lens
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[var(--c-muted)]">
          <span>© 2026 {site.name}. Seluruh hak cipta dilindungi.</span>
          <span>Obsidian Gallery Edition</span>
        </div>
      </div>
    </footer>
  );
}
