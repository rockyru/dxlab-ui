import { DxProgress } from "./progress";

export function DxBillingTemplate() {
  return (
    <div className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] p-5">
      <span className="text-[11px] font-semibold uppercase text-[var(--dx-accent-ink,#BD380F)]">Current Plan</span>
      <h3 className="mt-1 text-base font-semibold text-[var(--dx-ink,#211C19)]">DXLAB Pro · $24/mo</h3>
      <div className="mt-4"><DxProgress label="Monthly Token Quota" value={68} /></div>
    </div>
  );
}
