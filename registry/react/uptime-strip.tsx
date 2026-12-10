export function DxUptimeStrip({ label, sla, days }: { label: string; sla: string; days: ("ok" | "warn")[] }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex justify-between text-xs">
        <strong className="text-[var(--dx-ink,#211C19)]">{label}</strong>
        <span className="font-mono font-semibold text-green-700">{sla}</span>
      </div>
      <div className="grid h-7 grid-cols-28 gap-1">
        {days.map((d, i) => (
          <span key={i} className={`rounded-xs ${d === "warn" ? "bg-amber-500" : "bg-green-600"}`} />
        ))}
      </div>
    </div>
  );
}
