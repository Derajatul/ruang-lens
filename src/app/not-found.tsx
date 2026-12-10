import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 · Di luar fokus',
  description: 'Halaman atau seri foto yang Anda cari tidak tersedia di arsip Ruang Lens.',
};

export default function NotFound() {
  return (
    <section
      className="flex min-h-[85dvh] flex-col justify-between pt-32 pb-16"
      style={{ paddingInline: 'var(--gutter)' }}
    >
      <div>
        <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-accent)]">
          404 · Frame Kosong
        </p>
        <h1
          className="mt-4 font-display font-bold tracking-[-0.04em] leading-[0.9]"
          style={{ fontSize: 'var(--t-mega)' }}
        >
          Di luar fokus.
        </h1>
        <p className="mt-6 max-w-[44ch] text-base text-[var(--c-muted)]">
          Halaman atau seri foto yang Anda cari tidak tersedia di arsip Ruang Lens.
        </p>
      </div>

      <div>
        <Link href="/" className="btn-primary">
          Kembali ke Studio
        </Link>
      </div>
    </section>
  );
}
