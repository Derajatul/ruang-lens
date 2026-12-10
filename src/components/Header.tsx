'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';
import { scrollToTarget } from '@/engine';

const navLinks = [
  { label: 'Portofolio', href: '/#portofolio', hash: '#portofolio' },
  { label: 'Layanan', href: '/#layanan', hash: '#layanan' },
  { label: 'Konsultasi', href: '/#konsultasi', hash: '#konsultasi' },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    setMenuOpen(false);
    if (pathname === '/') {
      e.preventDefault();
      scrollToTarget(hash);
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 border-b border-[var(--c-line)] bg-[#0E0E0E]/90 backdrop-blur-sm"
      style={{ zIndex: 'var(--z-header)' }}
    >
      {/* Live exposure scroll progress bar */}
      <div
        data-exposure-bar
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[1px] w-full origin-left bg-[var(--c-accent)]"
        style={{ transform: 'scaleX(0.04)' }}
      />

      <div
        className="mx-auto flex items-center justify-between py-3.5"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        {/* Top-left: Studio Wordmark + Live Optical Indicator */}
        <div className="flex items-center gap-3.5">
          <Link
            href="/"
            className="roll font-display inline-flex min-h-[32px] items-center text-sm font-bold tracking-[-0.02em] uppercase sm:text-base"
            aria-label={`${site.name} Beranda`}
          >
            <span>{site.name}</span>
            <span aria-hidden="true">{site.name}</span>
          </Link>
          <span
            className="hidden items-center gap-2.5 border-l border-[var(--c-line)] pl-3.5 font-mono-tech text-[11px] tracking-wider text-[var(--c-muted)] md:inline-flex"
            aria-hidden="true"
          >
            <span
              data-idle-reticle
              className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[var(--c-accent)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--c-accent)]" />
            </span>
            <span data-exposure-readout>f/1.4 · 00%</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.hash)}
              className="roll inline-flex min-h-[32px] items-center text-sm font-medium text-[var(--c-fg)] transition-colors hover:text-[var(--c-muted)]"
            >
              <span>{item.label}</span>
              <span aria-hidden="true">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end font-mono-tech text-xs tracking-wider uppercase text-[var(--c-fg)] md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? 'Tutup' : 'Menu'}
        </button>
      </div>

      {/* Mobile Fullscreen Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[var(--c-line)] bg-[var(--c-bg)] px-5 py-8 md:hidden"
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-5">
            {navLinks.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.hash)}
                className="flex items-baseline justify-between border-b border-[var(--c-line)] pb-4 font-display text-2xl font-semibold tracking-tight"
              >
                <span>{item.label}</span>
                <span className="font-mono-tech text-xs text-[var(--c-muted)]">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>
          <p className="mt-6 font-mono-tech text-xs text-[var(--c-muted)]">
            {site.city} · {site.studioHours}
          </p>
        </div>
      )}
    </header>
  );
}
