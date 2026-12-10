'use client';

import { useEffect, useState } from 'react';
import { shootingTypes, site } from '@/data/site';

export function ConsultationForm() {
  const [name, setName] = useState('');
  const [shootingType, setShootingType] = useState(shootingTypes[0]);
  const [plannedDate, setPlannedDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    const onPreset = (e: Event) => {
      const detail = (e as CustomEvent<{ type?: string; note?: string }>).detail;
      if (detail?.type) setShootingType(detail.type);
      if (detail?.note) setNotes(detail.note);
    };
    window.addEventListener('ruanglens:preset', onPreset);
    return () => window.removeEventListener('ruanglens:preset', onPreset);
  }, []);

  const composedMessage = [
    'Halo Ruang Lens, saya ingin konsultasi proyek pemotretan:',
    `- Nama / Brand: ${name.trim() || '(belum diisi)'}`,
    `- Jenis Pemotretan: ${shootingType}`,
    `- Rencana Tanggal: ${plannedDate || 'Fleksibel / diskusi jadwal'}`,
    `- Catatan Brief: ${notes.trim() || '-'}`,
  ].join('\n');

  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    composedMessage
  )}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="konsultasi"
      aria-labelledby="konsultasi-heading"
      className="border-t border-[var(--c-line)] py-20 md:py-32"
      style={{ paddingInline: 'var(--gutter)' }}
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left column: Studio brief context + live message preview */}
        <div className="lg:col-span-5">
          <p className="font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]">
            03 / Brief &amp; Penjadwalan
          </p>
          <h2
            id="konsultasi-heading"
            className="mt-3 font-display font-bold tracking-[-0.035em] leading-[0.95]"
            style={{ fontSize: 'var(--t-xl)' }}
          >
            Konsultasi Proyek
          </h2>
          <p className="mt-5 max-w-[44ch] text-base text-[var(--c-muted)]">
            Isi ringkasan kebutuhan visual Anda. Saat dikirim, sistem menyusun pesan brief
            terstruktur langsung ke WhatsApp produser Ruang Lens.
          </p>

          {/* Live WhatsApp Brief Preview */}
          <div className="mt-8 border border-[var(--c-line)] bg-[var(--c-surface)] p-5">
            <div className="flex items-center justify-between border-b border-[var(--c-line)] pb-3 font-mono-tech text-xs text-[var(--c-muted)]">
              <span>Pratinjau Pesan WhatsApp</span>
              <span>+{site.whatsappNumber}</span>
            </div>
            <pre className="mt-4 whitespace-pre-wrap font-mono-tech text-xs leading-relaxed text-[var(--c-fg)]/85">
              {composedMessage}
            </pre>
          </div>
        </div>

        {/* Right column: Structured Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 gap-6 border border-[var(--c-line)] bg-[var(--c-surface)] p-6 sm:grid-cols-2 sm:p-10"
          >
            <div className="sm:col-span-2">
              <label
                htmlFor="brief-name"
                className="block font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]"
              >
                Nama / Brand *
              </label>
              <input
                id="brief-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Raka / Kala Roastery"
                className="mt-2.5 min-h-[48px] w-full rounded-[var(--radius)] border border-[var(--c-line)] bg-[var(--c-bg)] px-4 py-3 text-sm text-[var(--c-fg)] placeholder:text-[var(--c-muted)]/60 focus:border-[var(--c-fg)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="brief-type"
                className="block font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]"
              >
                Jenis Pemotretan *
              </label>
              <div className="relative mt-2.5">
                <select
                  id="brief-type"
                  name="shootingType"
                  value={shootingType}
                  onChange={(e) => setShootingType(e.target.value)}
                  className="min-h-[48px] w-full appearance-none rounded-[var(--radius)] border border-[var(--c-line)] bg-[var(--c-bg)] py-3 pr-11 pl-4 text-sm text-[var(--c-fg)] focus:border-[var(--c-fg)] focus:outline-none"
                >
                  {shootingTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#0E0E0E] text-[#F7F7F5]">
                      {type}
                    </option>
                  ))}
                </select>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[var(--c-muted)]"
                >
                  <path
                    d="M3 5.25L7 9.25L11 5.25"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />
                </svg>
              </div>
            </div>

            <div>
              <label
                htmlFor="brief-date"
                className="block font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]"
              >
                Rencana Tanggal
              </label>
              <input
                id="brief-date"
                name="plannedDate"
                type="date"
                value={plannedDate}
                onChange={(e) => setPlannedDate(e.target.value)}
                className="mt-2.5 min-h-[48px] w-full rounded-[var(--radius)] border border-[var(--c-line)] bg-[var(--c-bg)] px-4 py-3 text-sm text-[var(--c-fg)] focus:border-[var(--c-fg)] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="brief-notes"
                className="block font-mono-tech text-xs tracking-wider uppercase text-[var(--c-muted)]"
              >
                Catatan &amp; Referensi Visual
              </label>
              <textarea
                id="brief-notes"
                name="notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ceritakan jumlah SKU, konsep lokasi, nuansa pencahayaan, atau tenggat kampanye..."
                className="mt-2.5 w-full rounded-[var(--radius)] border border-[var(--c-line)] bg-[var(--c-bg)] px-4 py-3 text-sm text-[var(--c-fg)] placeholder:text-[var(--c-muted)]/60 focus:border-[var(--c-fg)] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--c-muted)]">
                Respon estimasi jadwal &amp; penawaran dalam 1 hari kerja.
              </p>
              <button type="submit" className="btn-primary">
                <span>Kirim Brief ke WhatsApp</span>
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

            {submittedUrl && (
              <div className="border border-[var(--c-accent)]/50 bg-[var(--c-bg)] p-4 text-xs sm:col-span-2">
                <p className="text-[var(--c-fg)]">
                  Brief siap dikirim ke WhatsApp. Jika jendela baru tidak terbuka otomatis,{' '}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw font-semibold text-[var(--c-accent)]"
                  >
                    klik tautan WhatsApp ini
                  </a>
                  .
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
