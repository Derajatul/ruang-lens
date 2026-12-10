'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { packages } from '@/data/site';
import { ease, prefersReducedMotion, scrollToTarget } from '@/engine';
import { usePage } from '@/engine/next';

export function ServicePackages() {
  const gridRef = useRef<HTMLDivElement>(null);

  usePage(() => {
    if (prefersReducedMotion() || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('article');
    gsap.fromTo(
      cards,
      { y: 32, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1.0,
        stagger: 0.08,
        ease: ease.out,
        scrollTrigger: { trigger: gridRef.current, start: 'top 88%', once: true },
      }
    );
  });

  const handleSelectPackage = (presetType: string) => {
    window.dispatchEvent(
      new CustomEvent('ruanglens:preset', {
        detail: { type: presetType },
      })
    );
    scrollToTarget('#konsultasi');
  };

  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="border-t border-[var(--c-line)] py-20 md:py-32"
      style={{ paddingInline: 'var(--gutter)' }}
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
            02 / Struktur Biaya &amp; Output Produksi
          </p>
          <h2
            id="layanan-heading"
            className="mt-3 font-display font-bold tracking-[-0.035em] leading-[0.95]"
            style={{ fontSize: 'var(--t-xl)' }}
          >
            Paket Layanan Transparan
          </h2>
        </div>
        <p className="text-sm text-[var(--c-muted)] md:col-span-5 md:text-right">
          Harga studio sudah mencakup kurasi pencahayaan, arahan set, dan pascaproduksi terkalibrasi.
        </p>
      </div>

      <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-6 md:mt-16 lg:grid-cols-3">
        {packages.map((pkg) => (
          <article
            key={pkg.id}
            className={`flex flex-col justify-between border p-7 sm:p-8 ${
              pkg.highlight
                ? 'border-[var(--c-fg)] bg-[var(--c-surface)]'
                : 'border-[var(--c-line)] bg-[var(--c-bg)]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-[var(--c-line)] pb-4">
                <span className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
                  {pkg.duration}
                </span>
                {pkg.highlight && (
                  <span className="bg-[var(--c-accent)] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider uppercase text-[#0E0E0E]">
                    Paling Diminati
                  </span>
                )}
              </div>

              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[var(--c-fg)]">
                {pkg.name}
              </h3>

              <p className="mt-2 font-mono-tech text-2xl font-medium tracking-tight text-[var(--c-fg)] sm:text-3xl">
                {pkg.price}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[var(--c-muted)]">
                {pkg.subtitle}
              </p>

              <div className="mt-7 border-t border-[var(--c-line)] pt-6">
                <p className="font-mono-tech text-[11px] tracking-wider uppercase text-[var(--c-muted)]">
                  Output yang didapat
                </p>
                <ul className="mt-4 space-y-3 text-sm text-[var(--c-fg)]/90">
                  {pkg.outputs.map((out) => (
                    <li key={out} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--c-accent)]"
                        aria-hidden="true"
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <button
                type="button"
                onClick={() => handleSelectPackage(pkg.presetType)}
                className={pkg.highlight ? 'btn-primary w-full' : 'btn-outline w-full'}
              >
                <span>Pilih {pkg.name}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M3 11L11 3M11 3H5M11 3V9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
