# DESIGN.md — Ruang Lens

## Phase 0: Brief
- **Subject:** Ruang Lens — Studio fotografi & visual komersial independen (Jakarta / Bandung) yang berfokus pada `Brand & Produk`, `Arsitektur & Interior`, dan `Potret Editorial`.
- **Audience:** Brand director, arsitek, desainer interior, agensi kreatif, dan pendiri merek lokal yang mencari produksi visual berstandar editorial.
- **Job of the site:** Memperlihatkan kurasi karya visual dengan kualitas galeri arsitektural, menjelaskan paket layanan secara transparan, dan mengarahkan klien untuk mengirim brief proyek langsung ke WhatsApp `6283874227450`.
- **Language:** Bahasa Indonesia (editorial, ringkas, spesifik, tanpa filler).
- **Explicit Assumptions (marked `placeholder: true` in `src/data/site.ts`):**
  - Lokasi operasional diasumsikan berbasis di Jakarta Selatan dengan jangkauan produksi Jabodetabek & Bandung.
  - 6 proyek portofolio kurasi adalah studi kasus fiktif yang realistis untuk Ruang Lens (menggunakan foto Unsplash berlisensi bebas yang dikurasi dalam satu kesatuan visual, dengan kredit fotografer di kolofon).
  - Jam studio lokal (WIB / UTC+7) dan nomor kontak WhatsApp `6283874227450` sesuai brief.

## Phase 1: Concept Card
```
Idea:        The viewport is an optical chamber (Ruang & Lensa) where light is metered, framed on an architectural 12-column grid, and locked into focus.
Metaphor:    Medium-format architectural studio camera & calibrated light-table.
Signature:   An optical viewfinder & exposure driver (scroll-linked focal-length/depth shift + interactive Gallery Lightbox Loupe with keyboard nav & EXIF production notes, plus an idle breathing light-meter/aperture pulse at rest).
Emotion:     Quiet authority, precision, and tactile editorial warmth in the first 3 seconds.
Motion verb: Focus & lock — crisp optical snap followed by a calm settle (expo.out).
Screenshot:  The asymmetric hero frame: oversized architectural display type ("RUANG LENS") flanking a sharp editorial photograph with calibrated corner coordinates, statement, and "Konsultasi Proyek" CTA.
```

## Phase 2: Art Direction System

### Palette
- `ground`: `#0E0E0E` (Obsidian darkroom — primary canvas)
- `surface`: `#161615` (Anodized studio aluminum — elevated cards, modal/lightbox & form fields)
- `ink`: `#F7F7F5` (Gallery off-white — primary text & high-contrast rules)
- `muted`: `#9E9C96` (Calibrated neutral gray — secondary captions, >= 6.8:1 contrast on `#0E0E0E`)
- `line`: `rgb(247 247 245 / 0.14)` (Architectural grid hairlines)
- `accent`: `#D94E28` (Darkroom safelight vermilion — active filter state, focus ring, live indicator; used sparingly)
- `curtain`: `#141413` (Page transition shutter)

### Typography
- **Display:** `Archivo` (Google Font, variable weight & width `wdth`) — architectural, tight tracking (`-0.04em`), tight leading (`0.88`), uppercase/sentence case with optical left margin alignment.
- **Body / UI:** `Plus Jakarta Sans` (Google Font) — clean, humanist geometric readability for Indonesian editorial copy (`16px–18px`, leading `1.55`).
- **Optical / Tabular Meta:** `JetBrains Mono` (Google Font) — strictly for tabular optical specs (`f/2.8`, `50mm`, `Rp 1.200.000`, frame numbers).

### Grid & Rhythm
- 12-column CSS grid with `--gutter: clamp(1rem, 0.8rem + 1.8vw, 2.5rem)`.
- 3 primary vertical alignment lines: col 1 (margin), col 5 (editorial offset), col 8 (right visual anchor).
- Varied section rhythm:
  1. **Hero (Full-viewport Asymmetric Split + Statement):** 2 curated editorial photographs, studio statement, and "Konsultasi Proyek" CTA.
  2. **Galeri Portofolio Pilihan (Gallery Wall + Interactive Filter & Lightbox):** 6 curated photographs across `Semua`, `Brand & Produk`, `Arsitektur & Interior`, `Potret Editorial`, with asymmetric 12-col placement and full lightbox modal preview.
  3. **Paket Layanan Transparan (Architectural Rate Card):** 3-tier transparent production packages (`Paket Katalog Produk Rp 1.200.000`, `Paket Editorial / Brand Rp 2.800.000`, `Custom Production`) with clear deliverables and direct pre-fill link to the consultation form.
  4. **Konsultasi Proyek (Studio Brief Builder → WhatsApp):** Structured 2-column brief form (`Nama / Brand`, `Jenis Pemotretan`, `Rencana Tanggal`, `Catatan`) with live message preview and instant WhatsApp `6283874227450` handoff.
  5. **Footer (Studio Colophon & Finale):** Large wordmark, photo credits, studio info, and floating corner badge `"Concept Demo by Andla Studio"` linking to `https://andla-studio-eta.vercel.app/`.

### Shape & Motion Language
- **Radius:** Sharp architectural `2px` (`--radius: 2px`), `9999px` only for the live safelight dot and floating badge pill.
- **Motion:** Single GSAP ticker driving Lenis smooth scroll + ScrollTrigger + optical driver. Eases: `expo.out` (1.1s–1.3s reveals), `expo.inOut` (0.85s shutter curtain), `power3.out` (0.3s micro-interactions).
- **Genericness Test:** Replaced generic centered hero + equal 3-card SaaS grid with an asymmetric 12-column architectural gallery wall, calibrated optical metadata, a darkroom shutter loader/transition, and a live WhatsApp brief composer.
