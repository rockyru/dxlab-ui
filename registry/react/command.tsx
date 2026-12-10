"use client";

import * as React from "react";
import { Dialog, VisuallyHidden } from "radix-ui";

export interface DxCommandItem {
  label: string;
  /** Your own id for the item, passed back in select. Not shown or searched. */
  value?: string;
  /** Muted text after the label, e.g. a path or a type. */
  hint?: string;
  shortcut?: string;
  /** Extra words that match the search. */
  keywords?: string[];
  disabled?: boolean;
}
export interface DxCommandGroup {
  heading?: string;
  items: DxCommandItem[];
}

export interface DxCommandProps {
  groups: DxCommandGroup[];
  onSelect?: (item: DxCommandItem) => void;
  placeholder?: string;
  emptyText?: string;
  /** Accessible name of the search box, list and (in dialog mode) dialog. */
  label?: string;
  /** Render as a modal palette, opened with open/onOpenChange or the hotkey. */
  dialog?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** In dialog mode, ⌘/Ctrl + this key toggles the palette. false turns it off. */
  hotkey?: string | false;
  className?: string;
}

function matches(item: DxCommandItem, terms: string[]) {
  const text = [item.label, ...(item.keywords ?? [])].join(" ").toLowerCase();
  return terms.every((t) => text.includes(t));
}

export function DxCommand({
  groups,
  onSelect,
  placeholder = "Type a command or search…",
  emptyText = "No results.",
  label = "Command palette",
  dialog = false,
  open: openProp,
  onOpenChange,
  hotkey = "k",
  className = "",
}: DxCommandProps) {
  const id = React.useId();
  const listId = `${id}-list`;
  const listRef = React.useRef<HTMLDivElement>(null);
  const [query, setQuery] = React.useState("");
  const [openState, setOpenState] = React.useState(false);
  const open = openProp ?? openState;
  const setOpen = React.useCallback(
    (v: boolean) => {
      setOpenState(v);
      onOpenChange?.(v);
    },
    [onOpenChange],
  );
  // Clear the search whenever the palette closes, however it was closed.
  React.useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const filtered = React.useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let index = 0;
    return groups
      .map((g, gi) => ({
        heading: g.heading,
        key: `${id}-g${gi}`,
        entries: g.items.filter((it) => matches(it, terms)).map((item) => ({ item, index: index++ })),
      }))
      .filter((g) => g.entries.length > 0);
  }, [groups, query, id]);
  const flat = filtered.flatMap((g) => g.entries);
  const enabled = flat.filter((e) => !e.item.disabled).map((e) => e.index);
  const firstEnabled = enabled[0] ?? -1;

  // Reset the highlight when the query or the set of results changes, not when the
  // caller merely passes a new (but equal) groups array on re-render.
  const resultsKey = flat.map((e) => `${e.item.label}\u0001${e.item.value ?? ""}\u0001${e.item.disabled ? 1 : 0}`).join("\u0000");
  const [active, setActive] = React.useState(firstEnabled);
  React.useEffect(() => setActive(firstEnabled), [query, resultsKey]);

  const optionId = (index: number) => `${listId}-${index}`;
  const activeId = enabled.includes(active) ? optionId(active) : undefined;

  React.useEffect(() => {
    // Scroll only the list (scrollIntoView would also scroll the page).
    const list = listRef.current;
    const el = activeId ? list?.querySelector<HTMLElement>(`#${CSS.escape(activeId)}`) : null;
    if (!list || !el) return;
    const pad = 5;
    if (el.offsetTop - pad < list.scrollTop) list.scrollTop = el.offsetTop - pad;
    else if (el.offsetTop + el.offsetHeight + pad > list.scrollTop + list.clientHeight)
      list.scrollTop = el.offsetTop + el.offsetHeight + pad - list.clientHeight;
  }, [activeId]);

  React.useEffect(() => {
    if (!dialog || !hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.shiftKey || e.altKey || e.metaKey === e.ctrlKey) return;
      if (e.key.toLowerCase() === hotkey.toLowerCase()) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog, hotkey, open, setOpen]);

  function move(step: 1 | -1) {
    if (!enabled.length) return;
    const pos = enabled.indexOf(active);
    setActive(enabled[pos < 0 ? (step === 1 ? 0 : enabled.length - 1) : (pos + step + enabled.length) % enabled.length]!);
  }

  function choose(item: DxCommandItem) {
    if (item.disabled) return;
    onSelect?.(item);
    if (dialog) setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || e.keyCode === 229) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      move(e.key === "ArrowDown" ? 1 : -1);
    } else if (e.key === "Enter") {
      const entry = flat.find((it) => it.index === active);
      if (entry) {
        e.preventDefault();
        choose(entry.item);
      }
    }
  }

  const palette = (
    <div
      className={`relative flex w-full flex-col overflow-hidden bg-[var(--dx-paper,#fff)] text-[var(--dx-ink,#211c19)] ${
        dialog
          ? ""
          : "supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)]"
      } ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-[var(--dx-line,#ede4dd)] px-3 text-[var(--dx-muted,#665b54)]">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={flat.length > 0}
          aria-controls={flat.length ? listId : undefined}
          aria-activedescendant={activeId}
          aria-label={label}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 border-0 bg-transparent py-[11px] text-[13.5px] text-[var(--dx-ink,#211c19)] outline-none placeholder:text-[var(--dx-muted,#665b54)] placeholder:opacity-80"
        />
      </div>
      {flat.length ? (
        <div id={listId} ref={listRef} role="listbox" aria-label={label} className="relative max-h-[300px] scroll-p-[5px] overflow-y-auto p-[5px]">
          {filtered.map((group) => (
            <div
              key={group.key}
              role="group"
              aria-labelledby={group.heading ? group.key : undefined}
              className="[&+&]:mt-1 [&+&]:border-t [&+&]:border-[var(--dx-line,#ede4dd)] [&+&]:pt-1"
            >
              {group.heading ? (
                <div
                  id={group.key}
                  aria-hidden="true"
                  className="px-[9px] pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--dx-muted,#665b54)]"
                >
                  {group.heading}
                </div>
              ) : null}
              {group.entries.map(({ item, index }) => (
                <div
                  key={index}
                  id={optionId(index)}
                  role="option"
                  aria-selected={index === active}
                  aria-disabled={item.disabled || undefined}
                  data-highlighted={index === active ? "" : undefined}
                  onPointerMove={() => !item.disabled && setActive(index)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(item)}
                  className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex cursor-pointer select-none items-center gap-2.5 rounded-[var(--dx-radius-sm,5px)] px-[9px] py-[7px] text-[13px] aria-disabled:cursor-not-allowed aria-disabled:opacity-50 data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)]"
                >
                  <span className="min-w-0 truncate">{item.label}</span>
                  {item.hint ? <span className="min-w-0 flex-1 truncate text-[12px] text-[var(--dx-muted,#665b54)]">{item.hint}</span> : null}
                  {item.shortcut ? (
                    <kbd className="ml-auto font-[family-name:var(--dx-mono,ui-monospace,monospace)] text-[11px] text-[var(--dx-muted,#665b54)]">
                      {item.shortcut}
                    </kbd>
                  ) : null}
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <p aria-hidden="true" className="m-0 px-3 py-[22px] text-center text-[12.5px] text-[var(--dx-muted,#665b54)]">
          {emptyText}
        </p>
      )}
      {/* Always present, so screen readers announce the text when it changes. */}
      <span role="status" className="sr-only">
        {flat.length ? "" : emptyText}
      </span>
    </div>
  );

  if (!dialog) return palette;

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-[rgba(24,20,18,0.48)] backdrop-blur-[4px] transition-opacity duration-150 starting:opacity-0 motion-reduce:transition-none" />
        <Dialog.Content
          aria-describedby={undefined}
          className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] fixed left-1/2 top-[min(18vh,140px)] z-[71] w-[min(560px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] shadow-[0_24px_64px_rgba(24,20,18,0.24)] outline-none transition-[opacity,scale] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] starting:scale-[0.98] starting:opacity-0 motion-reduce:transition-none"
        >
          <VisuallyHidden.Root asChild>
            <Dialog.Title>{label}</Dialog.Title>
          </VisuallyHidden.Root>
          {palette}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
