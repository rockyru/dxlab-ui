export function DxBarList({ items }: { items: { label: string; value: number; formatted?: string }[] }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="flex w-full flex-col gap-2">
      {items.map((it) => (
        <div key={it.label} className="supports-[corner-shape:squircle]:rounded-[calc(8px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] relative flex items-center justify-between overflow-hidden rounded-lg bg-[var(--dx-surface-subtle,#FAF8F6)] px-3 py-2 text-xs">
          <span style={{ width: `${Math.round((it.value / max) * 100)}%` }} className="pointer-events-none absolute inset-y-0 left-0 border-r-2 border-[var(--dx-accent,#FF5722)] bg-[var(--dx-accent-soft,#FFE2D2)]/70" />
          <span className="relative font-mono text-[var(--dx-ink,#211C19)]">{it.label}</span>
          <strong className="relative font-mono text-[var(--dx-ink,#211C19)]">{it.formatted ?? it.value}</strong>
        </div>
      ))}
    </div>
  );
}
