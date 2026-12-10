import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { portfolio } from '@/data/site';
import { HydrationGate } from '@/engine/next';

export function generateStaticParams() {
  return portfolio.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/karya/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolio.find((p) => p.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: `${item.title} — ${item.category} untuk ${item.client}. ${item.brief}`,
  };
}

export default async function KaryaDetailPage({ params }: PageProps<'/karya/[slug]'>) {
  const { slug } = await params;
  const index = portfolio.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();

  const item = portfolio[index];
  const next = portfolio[(index + 1) % portfolio.length];

  return (
    <>
      <article
        className="pt-28 pb-20 md:pt-36 md:pb-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <div className="mb-8">
          <Link
            href="/#portofolio"
            className="link-draw inline-flex items-center gap-2 font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)] hover:text-[var(--c-fg)]"
          >
            ← Kembali ke Galeri
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-accent)]">
              {item.category} · {item.year}
            </p>
            <h1
              data-split="lines"
              data-intro
              className="mt-3 font-display font-bold tracking-[-0.04em] leading-[0.92]"
              style={{ fontSize: 'var(--t-xl)' }}
            >
              {item.title}
            </h1>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="font-mono-tech text-xs text-[var(--c-muted)]">Klien</p>
            <p className="mt-1 text-base font-medium text-[var(--c-fg)]">{item.client}</p>
          </div>
        </div>

        <figure data-reveal="clip" data-intro className="mt-10 md:mt-14">
          <div className="photo-frame aspect-[16/9] w-full">
            <Image
              src={item.src}
              alt={item.alt}
              width={1600}
              height={1067}
              loading="eager"
              fetchPriority="high"
              data-critical
              sizes="100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </figure>

        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-[var(--c-line)] pt-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
              Ringkasan Produksi
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[var(--c-fg)]/90">
              {item.brief}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
              Spesifikasi Optik
            </h2>
            <dl className="mt-4 space-y-2 font-mono-tech text-xs">
              <div className="flex justify-between border-b border-[var(--c-line)] pb-1.5">
                <dt className="text-[var(--c-muted)]">Lensa</dt>
                <dd>{item.optics.lens}</dd>
              </div>
              <div className="flex justify-between border-b border-[var(--c-line)] pb-1.5">
                <dt className="text-[var(--c-muted)]">Bukaan</dt>
                <dd>{item.optics.aperture}</dd>
              </div>
              <div className="flex justify-between border-b border-[var(--c-line)] pb-1.5">
                <dt className="text-[var(--c-muted)]">Shutter</dt>
                <dd>{item.optics.shutter}</dd>
              </div>
              <div className="flex justify-between border-b border-[var(--c-line)] pb-1.5">
                <dt className="text-[var(--c-muted)]">ISO</dt>
                <dd>{item.optics.iso}</dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
              Output Klien
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[var(--c-fg)]/90">
              {item.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <span className="text-[var(--c-accent)]" aria-hidden="true">
                    —
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next Project */}
        <div className="mt-20 border-t border-[var(--c-line)] pt-10">
          <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
            Proyek Berikutnya
          </p>
          <Link
            href={`/karya/${next.slug}/`}
            className="mt-3 inline-flex items-baseline gap-4 font-display font-bold tracking-tight text-[var(--c-fg)] transition-colors hover:text-[var(--c-muted)]"
            style={{ fontSize: 'var(--t-l)' }}
          >
            <span>{next.title}</span>
            <span className="font-mono-tech text-sm text-[var(--c-accent)]">→</span>
          </Link>
        </div>
      </article>
      <Footer />
      <HydrationGate />
    </>
  );
}
