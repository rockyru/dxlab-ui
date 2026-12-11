"use client";

import * as React from "react";
import { Select } from "radix-ui";

export interface DxSelectOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}

export interface DxSelectProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Select.Root>, "children"> {
  options: (string | DxSelectOption)[];
  label?: string;
  description?: string;
  placeholder?: string;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

export function DxSelect({
  options,
  label,
  description,
  placeholder = "Select an option",
  id,
  className = "",
  disabled,
  "aria-label": ariaLabel,
  ...props
}: DxSelectProps) {
  const autoId = React.useId();
  const triggerId = id ?? autoId;
  const items = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));

  return (
    <div
      data-disabled={disabled ? "" : undefined}
      className={`flex w-full flex-col gap-1.5 data-[disabled]:opacity-55 ${className}`}
    >
      {label ? (
        <span id={`${triggerId}-label`} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
          {label}
        </span>
      ) : null}
      <Select.Root disabled={disabled} {...props}>
        <Select.Trigger
          id={triggerId}
          aria-labelledby={label ? `${triggerId}-label` : undefined}
          aria-label={label ? undefined : ariaLabel}
          aria-describedby={description ? `${triggerId}-desc` : undefined}
          className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] group flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-border-input,#8f8178)] bg-[var(--dx-paper,#fff)] px-[11px] py-2 text-left text-[13.5px] text-[var(--dx-ink,#211c19)] outline-none transition-[border-color,box-shadow] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] data-[disabled]:cursor-not-allowed data-[disabled]:hover:border-[var(--dx-border-strong,#d9ccc3)] data-[placeholder]:text-[var(--dx-muted,#665b54)] data-[state=open]:border-[var(--dx-accent,#ff5722)] data-[state=open]:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] motion-reduce:transition-none"
        >
          <span className="truncate">
            <Select.Value placeholder={placeholder} />
          </span>
          <Select.Icon asChild>
            <svg
              viewBox="0 0 12 12"
              width="12"
              height="12"
              aria-hidden="true"
              className="shrink-0 text-[var(--dx-muted,#665b54)] transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            >
              <path d="M3 4.5 6 7.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content
            position="popper"
            side="bottom"
            sideOffset={6}
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-popover,75)] max-h-[min(320px,var(--radix-select-content-available-height))] w-[var(--radix-select-trigger-width)] min-w-40 origin-[var(--radix-select-content-transform-origin)] overflow-hidden rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] text-[var(--dx-ink,#211c19)] shadow-[0_12px_32px_-12px_rgba(33,28,25,0.22),0_2px_6px_rgba(33,28,25,0.06)]"
          >
            <Select.Viewport className="p-1">
              {items.map((o) => (
                <Select.Item
                  key={o.value}
                  value={o.value}
                  disabled={o.disabled}
                  className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] relative flex cursor-pointer select-none items-center gap-2 rounded-[var(--dx-radius-sm,5px)] py-[7px] pl-7 pr-2.5 text-[13px] outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)] data-[state=checked]:font-semibold"
                >
                  <Select.ItemIndicator className="absolute left-[9px] inline-flex text-[var(--dx-accent,#ff5722)]">
                    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                      <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Select.ItemIndicator>
                  <span className="min-w-0 flex-1">
                    <Select.ItemText>{o.label}</Select.ItemText>
                  </span>
                  {o.hint ? (
                    <span className="ml-auto font-mono text-[11.5px] tabular-nums text-[var(--dx-muted,#665b54)]">
                      {o.hint}
                    </span>
                  ) : null}
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
      {description ? (
        <span id={`${triggerId}-desc`} className="text-xs text-[var(--dx-muted,#665b54)]">
          {description}
        </span>
      ) : null}
    </div>
  );
}
