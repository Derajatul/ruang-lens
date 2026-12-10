import Image from 'next/image';
import { ConsultationForm } from '@/components/ConsultationForm';
import { Footer } from '@/components/Footer';
import { PortfolioGallery } from '@/components/PortfolioGallery';
import { ServicePackages } from '@/components/ServicePackages';
import { site } from '@/data/site';
import { HydrationGate } from '@/engine/next';

export default function HomePage() {
  return (
    <>
      {/* Hero: Visual-first architectural obsidian gallery */}
      <section
        aria-label="Pengenalan Studio"
        className="pt-24 pb-16 md:pt-32 md:pb-24"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-9">
            <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
              {site.hero.eyebrow}
            </p>
            <h1
              data-split="lines"
              data-intro
              className="mt-4 font-display font-bold tracking-[-0.045em] leading-[0.88] text-[var(--c-fg)]"
              style={{ fontSize: 'var(--t-mega)', marginLeft: '-0.04em' }}
            >
              {site.hero.headline}
            </h1>
          </div>

          <div className="md:col-span-3 md:pb-2">
            <p className="font-mono-tech text-xs text-[var(--c-muted)]">
              3 Fokus Produksi:
              <br />
              Brand &amp; Produk
              <br />
              Arsitektur &amp; Interior
              <br />
              Potret Editorial
            </p>
          </div>
        </div>

        {/* Asymmetric Dual-Photo Editorial Stage */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-12 md:items-start">
          {/* Primary Hero Photograph */}
          <figure
            data-reveal="clip"
            data-intro
            className="md:col-span-7"
          >
            <div className="photo-frame aspect-[16/10] w-full">
              <Image
                src={site.hero.primaryImage.src}
                alt={site.hero.primaryImage.alt}
                width={1600}
                height={1067}
                loading="eager"
                fetchPriority="high"
                data-critical
                sizes="(max-width: 767px) 100vw, 58vw"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono-tech text-[11px] text-[var(--c-muted)]">
              <span>{site.hero.primaryImage.caption}</span>
              <span>35mm · f/2.8</span>
            </figcaption>
          </figure>

          {/* Secondary Hero Photograph + Statement + CTA */}
          <div className="flex flex-col justify-between gap-8 md:col-span-5">
            <figure data-reveal="clip" data-intro data-delay="0.12">
              <div className="photo-frame aspect-[16/10] w-full">
                <Image
                  src={site.hero.secondaryImage.src}
                  alt={site.hero.secondaryImage.alt}
                  width={1600}
                  height={1067}
                  loading="eager"
                  data-critical
                  sizes="(max-width: 767px) 100vw, 40vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono-tech text-[11px] text-[var(--c-muted)]">
                <span>{site.hero.secondaryImage.caption}</span>
                <span>ISO 100</span>
              </figcaption>
            </figure>

            <div className="border-t border-[var(--c-line)] pt-6">
              <p
                data-split="lines"
                data-intro
                data-delay="0.18"
                className="max-w-[44ch] text-base leading-relaxed text-[var(--c-fg)]/90 sm:text-lg"
              >
                {site.hero.statement}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a href="#konsultasi" className="btn-primary">
                  <span>{site.hero.ctaLabel}</span>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M3 11L11 3M11 3H5M11 3V9"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="square"
                    />
                  </svg>
                </a>
                <a href="#portofolio" className="btn-outline">
                  Lihat Kurasi Karya
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PortfolioGallery />
      <ServicePackages />
      <ConsultationForm />
      <Footer />
      <HydrationGate />
    </>
  );
}
