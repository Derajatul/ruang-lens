import { site } from '@/data/site';

export function DemoBadge() {
  return (
    <a
      href={site.demoBadge.href}
      target="_blank"
      rel="noopener noreferrer"
      className="demo-badge"
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--c-accent)]"
      />
      <span>{site.demoBadge.label}</span>
    </a>
  );
}
