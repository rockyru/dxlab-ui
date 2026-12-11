"use client";

import * as React from "react";
import { Popover } from "radix-ui";

export interface DxComboboxOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}

export interface DxComboboxProps {
  options: (string | DxComboboxOption)[];
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  description?: string;
  placeholder?: string;
  emptyText?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

export function DxCombobox({
  options,
  value,
  onValueChange,
  label,
  description,
  placeholder = "Search…",
  emptyText = "No matches",
  name,
  disabled,
  required,
  id,
  className = "",
  "aria-label": ariaLabel,
}: DxComboboxProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const listId = `${inputId}-list`;
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const items = React.useMemo(
    () => options.map((o) => (typeof o === "string" ? { value: o, label: o } : o)),
    [options],
  );
  const selected = items.find((o) => o.value === value);

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState<string | null>(null);
  const [active, setActive] = React.useState(-1);

  const q = (query ?? "").trim().toLowerCase();
  const filtered = q ? items.filter((o) => o.label.toLowerCase().includes(q)) : items;
  const enabled = filtered.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);

  function openList() {
    if (disabled) return;
    setOpen(true);
    const current = filtered.findIndex((o) => o.value === value && !o.disabled);
    setActive(current >= 0 ? current : (enabled[0] ?? -1));
  }

  function close() {
    setOpen(false);
    setQuery(null);
    setActive(-1);
  }

  function choose(o: DxComboboxOption) {
    if (o.disabled) return;
    onValueChange?.(o.value);
    close();
  }

  function move(step: 1 | -1) {
    if (!enabled.length) return;
    const pos = enabled.indexOf(active);
    const next = pos < 0 ? (step === 1 ? 0 : enabled.length - 1) : (pos + step + enabled.length) % enabled.length;
    setActive(enabled[next]!);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) openList();
      else move(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      const o = filtered[active];
      if (o) choose(o);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      close();
    }
  }

  const activeId = open && active >= 0 && filtered[active] ? `${listId}-${active}` : undefined;

  return (
    <div
      data-disabled={disabled ? "" : undefined}
      className={`flex w-full flex-col gap-1.5 data-[disabled]:opacity-55 ${className}`}
    >
      {label ? (
        <label htmlFor={inputId} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
          {label}
        </label>
      ) : null}
      <Popover.Root open={open} onOpenChange={(o) => (o ? openList() : close())}>
        <Popover.Anchor asChild>
          <div
            ref={anchorRef}
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex items-center rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-border-input,#8f8178)] bg-[var(--dx-paper,#fff)] transition-[border-color,box-shadow] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-within:border-[var(--dx-accent,#ff5722)] focus-within:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] motion-reduce:transition-none"
          >
            <input
              id={inputId}
              role="combobox"
              autoComplete="off"
              aria-autocomplete="list"
              aria-expanded={open}
              aria-controls={open ? listId : undefined}
              aria-activedescendant={activeId}
              aria-label={label ? undefined : ariaLabel}
              aria-describedby={description ? `${inputId}-desc` : undefined}
              disabled={disabled}
              required={required}
              placeholder={placeholder}
              value={query ?? selected?.label ?? ""}
              onChange={(e) => {
                setQuery(e.target.value);
                if (!open) setOpen(true);
                setActive(0);
              }}
              onClick={() => (open ? undefined : openList())}
              onKeyDown={onKeyDown}
              className="min-w-0 flex-1 bg-transparent px-[11px] py-2 text-[13.5px] text-[var(--dx-ink,#211c19)] outline-none placeholder:text-[var(--dx-muted,#665b54)] placeholder:opacity-80 disabled:cursor-not-allowed"
            />
            <button
              type="button"
              tabIndex={-1}
              aria-label="Show options"
              disabled={disabled}
              onClick={() => (open ? close() : openList())}
              className="group inline-flex cursor-pointer items-center self-stretch border-0 bg-transparent px-2.5 text-[var(--dx-muted,#665b54)] disabled:cursor-not-allowed"
              data-state={open ? "open" : "closed"}
            >
              <svg
                viewBox="0 0 12 12"
                width="12"
                height="12"
                aria-hidden="true"
                className="transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
              >
                <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </Popover.Anchor>
        <Popover.Portal>
          <Popover.Content
            side="bottom"
            align="start"
            sideOffset={6}
            onOpenAutoFocus={(e) => e.preventDefault()}
            onInteractOutside={(e) => {
              if (anchorRef.current?.contains(e.target as Node)) e.preventDefault();
            }}
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-popover,75)] max-h-[min(300px,var(--radix-popover-content-available-height))] w-[var(--radix-popover-trigger-width)] min-w-[180px] overflow-y-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] p-1 text-[var(--dx-ink,#211c19)] shadow-[0_12px_32px_-12px_rgba(33,28,25,0.22),0_2px_6px_rgba(33,28,25,0.06)]"
          >
            <div id={listId} role="listbox" aria-label={label ?? ariaLabel}>
              {filtered.length === 0 ? (
                <div className="p-2.5 text-center text-[12.5px] text-[var(--dx-muted,#665b54)]">{emptyText}</div>
              ) : (
                filtered.map((o, i) => {
                  const isSelected = o.value === value;
                  return (
                    <div
                      key={o.value}
                      id={`${listId}-${i}`}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={o.disabled || undefined}
                      data-highlighted={i === active ? "" : undefined}
                      onPointerMove={() => !o.disabled && setActive(i)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => choose(o)}
                      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] relative flex cursor-pointer select-none items-center gap-2 rounded-[var(--dx-radius-sm,5px)] py-[7px] pl-7 pr-2.5 text-[13px] data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)] aria-disabled:cursor-not-allowed aria-disabled:opacity-50 ${isSelected ? "font-semibold" : ""}`}
                    >
                      {isSelected ? (
                        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" className="absolute left-[9px] text-[var(--dx-accent,#ff5722)]">
                          <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : null}
                      <span className="min-w-0 flex-1">{o.label}</span>
                      {o.hint ? (
                        <span className="ml-auto font-mono text-[11.5px] text-[var(--dx-muted,#665b54)]">{o.hint}</span>
                      ) : null}
                    </div>
                  );
                })
              )}
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      {name ? <input type="hidden" name={name} value={value ?? ""} /> : null}
      {description ? (
        <span id={`${inputId}-desc`} className="text-xs text-[var(--dx-muted,#665b54)]">
          {description}
        </span>
      ) : null}
    </div>
  );
}
