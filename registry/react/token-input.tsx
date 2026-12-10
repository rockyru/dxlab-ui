"use client";

import * as React from "react";

export interface DxTokenInputProps {
  value: string[];
  onValueChange: (value: string[]) => void;
  label?: string;
  description?: string;
  placeholder?: string;
  name?: string;
  disabled?: boolean;
  /** Characters that commit the draft as a token, besides Enter. */
  delimiters?: string[];
  allowDuplicates?: boolean;
  max?: number;
  className?: string;
  "aria-label"?: string;
}

export function DxTokenInput({
  value,
  onValueChange,
  label,
  description,
  placeholder = "Add tag...",
  name,
  disabled,
  delimiters = [","],
  allowDuplicates = false,
  max,
  className = "",
  "aria-label": ariaLabel,
}: DxTokenInputProps) {
  const id = React.useId();
  const [draft, setDraft] = React.useState("");
  const [status, setStatus] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  const commit = (raw: string) => {
    const next = raw.trim();
    setDraft("");
    if (!next) return;
    if (!allowDuplicates && value.includes(next)) return;
    if (max !== undefined && value.length >= max) return;
    onValueChange([...value, next]);
    setStatus(`Added ${next}`);
  };

  const remove = (index: number) => {
    setStatus(`Removed ${value[index]}`);
    onValueChange(value.filter((_, i) => i !== index));
    inputRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Enter" || delimiters.includes(e.key)) {
      if (draft.trim() || e.key === "Enter") e.preventDefault();
      commit(draft);
    } else if (e.key === "Backspace" && draft === "" && value.length) {
      e.preventDefault();
      remove(value.length - 1);
    }
  };

  const onPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text");
    if (!/[\n,]/.test(text)) return;
    e.preventDefault();
    const seen = new Set(value);
    const added: string[] = [];
    for (const part of text.split(/[\n,]/)) {
      const t = part.trim();
      if (!t || (!allowDuplicates && (seen.has(t) || added.includes(t)))) continue;
      if (max !== undefined && value.length + added.length >= max) break;
      added.push(t);
    }
    if (added.length) {
      onValueChange([...value, ...added]);
      setStatus(`Added ${added.join(", ")}`);
    }
  };

  return (
    <div className={`relative flex w-full flex-col gap-1.5 ${disabled ? "opacity-55" : ""} ${className}`}>
      {label ? (
        <label htmlFor={`${id}-input`} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
          {label}
        </label>
      ) : null}
      <div
        role="group"
        aria-label={label ? undefined : ariaLabel}
        onClick={() => inputRef.current?.focus()}
        className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex cursor-text flex-wrap items-center gap-1.5 rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] px-2 py-1.5 transition-[border-color,box-shadow] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-within:border-[var(--dx-accent,#ff5722)] focus-within:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] motion-reduce:transition-none"
      >
        {value.length ? (
          <ul aria-label={label ? `${label} tokens` : "Tokens"} className="contents">
            {value.map((tok, i) => (
              <li
                key={`${tok}-${i}`}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] py-0.5 pl-[9px] pr-1 font-mono text-xs text-[var(--dx-ink,#211c19)]"
              >
                <span>{tok}</span>
                <button
                  type="button"
                  aria-label={`Remove ${tok}`}
                  disabled={disabled}
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(i);
                  }}
                  className="inline-flex size-[18px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-[var(--dx-muted,#665b54)] hover:bg-[var(--dx-accent-soft,#ffe2d2)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent,#ff5722)]"
                >
                  <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                    <path d="M3 3l6 6M9 3 3 9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                  </svg>
                </button>
                {name ? <input type="hidden" name={name} value={tok} /> : null}
              </li>
            ))}
          </ul>
        ) : null}
        <input
          ref={inputRef}
          id={`${id}-input`}
          type="text"
          autoComplete="off"
          value={draft}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={label ? undefined : ariaLabel}
          aria-describedby={description ? `${id}-desc` : undefined}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onPaste={onPaste}
          onBlur={() => commit(draft)}
          className="min-w-[90px] flex-1 border-0 bg-transparent px-0.5 py-[3px] text-[13px] text-[var(--dx-ink,#211c19)] outline-none placeholder:text-[var(--dx-muted,#665b54)] placeholder:opacity-80"
        />
      </div>
      {description ? (
        <span id={`${id}-desc`} className="text-xs text-[var(--dx-muted,#665b54)]">
          {description}
        </span>
      ) : null}
      <span role="status" aria-live="polite" className="sr-only">
        {status}
      </span>
    </div>
  );
}
