import * as React from "react";

export function DxAuthCard({ onSubmit }: { onSubmit?: (email: string) => void }) {
  const [email, setEmail] = React.useState("");
  return (
    <section className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full max-w-sm rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-white p-5">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--dx-accent-ink,#BD380F)]">Workspace Access</span>
      <h3 className="mt-1 text-lg font-semibold text-[var(--dx-ink,#211C19)]">Sign in to DXLAB</h3>
      <form onSubmit={(e) => { e.preventDefault(); onSubmit?.(email); }} className="mt-4 flex flex-col gap-3">
        <button type="button" className="supports-[corner-shape:squircle]:rounded-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full rounded-md bg-[var(--dx-ink,#211C19)] py-2 text-xs font-semibold text-white">Continue with GitHub</button>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="supports-[corner-shape:squircle]:rounded-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full rounded-md border border-[var(--dx-border-strong,#D9CCC3)] px-3 py-2 text-sm" />
        <button type="submit" className="supports-[corner-shape:squircle]:rounded-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full rounded-md bg-[var(--dx-accent,#FF5722)] py-2 text-xs font-semibold text-white">Send magic link</button>
      </form>
    </section>
  );
}
