'use client';

import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { categories, portfolio, type Category, type PortfolioItem } from '@/data/site';
import { scrollToTarget, startScroll, stopScroll } from '@/engine';

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<'Semua' | Category>('Semua');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'Semua'
      ? portfolio
      : portfolio.filter((item) => item.category === activeCategory);

  const selectedItem: PortfolioItem | null =
    selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
    document.documentElement.classList.remove('modal-open');
    startScroll();
  }, []);

  const openModal = useCallback((idx: number) => {
    setSelectedIndex(idx);
    document.documentElement.classList.add('modal-open');
    document.getElementById('cursor')?.classList.remove('is-active');
    stopScroll();
  }, []);

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove('modal-open');
    };
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex, closeModal, goPrev, goNext]);

  // Asymmetric 12-col desktop spans for gallery wall rhythm
  const desktopGridClasses = [
    'md:col-span-7',
    'md:col-span-5',
    'md:col-span-5',
    'md:col-span-7',
    'md:col-span-6',
    'md:col-span-6',
  ];

  const handleConsultProject = (item: PortfolioItem) => {
    closeModal();
    window.dispatchEvent(
      new CustomEvent('ruanglens:preset', {
        detail: {
          type: `Custom Production: ${item.category}`,
          note: `Tertarik dengan referensi "${item.title}" (${item.category}).`,
        },
      })
    );
    setTimeout(() => scrollToTarget('#konsultasi'), 80);
  };

  return (
    <section
      id="portofolio"
      aria-labelledby="portofolio-heading"
      className="border-t border-[var(--c-line)] py-20 md:py-32"
      style={{ paddingInline: 'var(--gutter)' }}
    >
      {/* Section Header + Category Filter */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
            01 / Kurasi Karya (6 Seri Pilihan)
          </p>
          <h2
            id="portofolio-heading"
            className="mt-3 font-display font-bold tracking-[-0.035em] leading-[0.95]"
            style={{ fontSize: 'var(--t-xl)' }}
          >
            Galeri Portofolio Pilihan
          </h2>
        </div>

        <div className="md:col-span-6 md:flex md:justify-end">
          <div
            role="tablist"
            aria-label="Filter kategori portofolio"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat);
                    setSelectedIndex(null);
                  }}
                  className={`min-h-[44px] whitespace-nowrap rounded-[var(--radius)] border px-3.5 py-2 text-xs font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${
                    isActive
                      ? 'border-[var(--c-fg)] bg-[var(--c-fg)] text-[var(--c-bg)] hover:opacity-90'
                      : 'border-[var(--c-line)] bg-transparent text-[var(--c-muted)] hover:border-[var(--c-fg)] hover:bg-[var(--c-surface)] hover:text-[var(--c-fg)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Asymmetric Gallery Grid */}
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 md:mt-16 md:grid-cols-12 md:gap-y-16">
        {filtered.map((item, idx) => (
          <article
            key={item.slug}
            className={`photo-card group col-span-1 ${
              activeCategory === 'Semua'
                ? desktopGridClasses[idx % desktopGridClasses.length]
                : 'md:col-span-6'
            }`}
          >
            <button
              type="button"
              onClick={() => openModal(idx)}
              data-cursor="Buka"
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--c-accent)]"
            >
              <div className="photo-frame aspect-[16/10] w-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1600}
                  height={1067}
                  sizes="(max-width: 767px) 100vw, 58vw"
                  className="h-full w-full object-cover"
                />
                {/* Optical corner frame tag */}
                <span className="pointer-events-none absolute top-3 left-3 bg-[#0E0E0E]/80 px-2.5 py-1 font-mono-tech text-[11px] tracking-wider uppercase text-[var(--c-fg)] backdrop-blur-xs">
                  {item.category}
                </span>
                <span className="pointer-events-none absolute right-3 bottom-3 bg-[#0E0E0E]/80 px-2.5 py-1 font-mono-tech text-[11px] text-[var(--c-muted)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {item.optics.lens} · {item.optics.aperture}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[var(--c-line)] pb-3.5">
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--c-fg)] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--c-muted)]">{item.client}</p>
                </div>
                <span className="font-mono-tech text-xs text-[var(--c-muted)]">
                  {item.year}
                </span>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Lightbox / Modal Preview (portaled to body so z-[100] sits above <header> stacking context) */}
      {selectedItem &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0E0E0E]/95 p-4 pt-20 backdrop-blur-md sm:p-8"
            onClick={closeModal}
          >
          <div
            className="relative grid max-h-[92dvh] w-full max-w-6xl grid-cols-1 overflow-y-auto border border-[var(--c-line)] bg-[var(--c-surface)] lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Tutup pratinjau"
              className="absolute top-3 right-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--c-line)] bg-[#0E0E0E]/90 px-3 font-mono-tech text-xs uppercase text-[var(--c-fg)] transition-colors hover:bg-[var(--c-fg)] hover:text-[var(--c-bg)]"
            >
              Tutup [Esc]
            </button>

            {/* Lightbox Image */}
            <div className="relative bg-[#080808] lg:col-span-8">
              <div className="aspect-[16/10] w-full lg:h-full lg:min-h-[480px]">
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  width={1600}
                  height={1067}
                  sizes="(max-width: 1023px) 100vw, 66vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Lightbox Details */}
            <div className="flex flex-col justify-between p-6 pb-20 sm:p-8 lg:col-span-4 lg:pb-8">
              <div>
                <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-accent)]">
                  {selectedItem.category}
                </p>
                <h3
                  id="lightbox-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--c-fg)]"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--c-muted)]">
                  Klien: {selectedItem.client} · {selectedItem.year}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[var(--c-fg)]/90">
                  {selectedItem.brief}
                </p>

                {/* Optical EXIF Specs */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[var(--c-line)] py-4 font-mono-tech text-xs">
                  <div>
                    <span className="block text-[var(--c-muted)]">Lensa</span>
                    <span>{selectedItem.optics.lens}</span>
                  </div>
                  <div>
                    <span className="block text-[var(--c-muted)]">Bukaan</span>
                    <span>{selectedItem.optics.aperture}</span>
                  </div>
                  <div>
                    <span className="block text-[var(--c-muted)]">Shutter</span>
                    <span>{selectedItem.optics.shutter}</span>
                  </div>
                  <div>
                    <span className="block text-[var(--c-muted)]">ISO</span>
                    <span>{selectedItem.optics.iso}</span>
                  </div>
                </div>

                {/* Deliverables */}
                <ul className="mt-5 space-y-1.5 text-xs text-[var(--c-muted)]">
                  {selectedItem.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="text-[var(--c-accent)]" aria-hidden="true">
                        /
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={() => handleConsultProject(selectedItem)}
                  className="btn-primary w-full"
                >
                  Konsultasikan Gaya Serupa
                </button>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Foto sebelumnya"
                      className="btn-outline min-h-[44px] whitespace-nowrap px-3 text-xs"
                    >
                      ← Sebelumnya
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Foto berikutnya"
                      className="btn-outline min-h-[44px] whitespace-nowrap px-3 text-xs"
                    >
                      Berikutnya →
                    </button>
                  </div>
                  <Link
                    href={`/karya/${selectedItem.slug}/`}
                    onClick={closeModal}
                    className="link-draw whitespace-nowrap font-mono-tech text-xs text-[var(--c-muted)] hover:text-[var(--c-fg)]"
                  >
                    Detail Studi
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
}
