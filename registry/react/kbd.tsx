import * as React from "react";

export interface DxKbdProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** A chord string ("Shift+Enter") or an array of keys (["⌘", "K"]). */
  keys: string | string[];
}

export function DxKbd({ keys, className = "", ...props }: DxKbdProps) {
  const list = Array.isArray(keys)
    ? keys
    : keys.split("+").map((k) => k.trim()).filter(Boolean);
  return (
    <span className={`inline-flex items-center gap-[3px] ${className}`} {...props}>
      {list.map((k, i) => (
        <React.Fragment key={`${i}-${k}`}>
          {i > 0 ? (
            <span aria-hidden="true" className="text-[10.5px] text-[var(--dx-muted,#665b54)]">+</span>
          ) : null}
          <kbd className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex h-[21px] min-w-[21px] items-center justify-center rounded-[var(--dx-radius-sm,5px)] border border-b-2 border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] px-[5px] font-mono text-[11px] font-semibold text-[var(--dx-ink,#211c19)]">
            {k}
          </kbd>
        </React.Fragment>
      ))}
    </span>
  );
}
