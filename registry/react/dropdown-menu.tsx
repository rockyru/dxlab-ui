"use client";

import * as React from "react";
import { DropdownMenu } from "radix-ui";

export interface DxDropdownMenuAction {
  type?: "item";
  label: string;
  value?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
}
export interface DxDropdownMenuCheckbox {
  type: "checkbox";
  label: string;
  value?: string;
  checked: boolean;
  shortcut?: string;
  disabled?: boolean;
}
export interface DxDropdownMenuSeparator {
  type: "separator";
}
export interface DxDropdownMenuLabel {
  type: "label";
  label: string;
}
export type DxDropdownMenuEntry =
  | DxDropdownMenuAction
  | DxDropdownMenuCheckbox
  | DxDropdownMenuSeparator
  | DxDropdownMenuLabel;

export interface DxDropdownMenuProps
  extends Omit<React.ComponentPropsWithoutRef<typeof DropdownMenu.Root>, "children"> {
  items: DxDropdownMenuEntry[];
  /** Text for the default trigger button. */
  label?: string;
  /** Custom trigger. Must be a single element that can hold a ref. */
  trigger?: React.ReactElement;
  onSelect?: (item: DxDropdownMenuAction, event: Event) => void;
  onCheckedChange?: (item: DxDropdownMenuCheckbox, checked: boolean) => void;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  disabled?: boolean;
  className?: string;
}

const itemBase =
  "flex w-full cursor-default select-none items-center gap-4 rounded-[var(--dx-radius-sm,5px)] px-[9px] py-1.5 text-[12.5px] leading-[1.35] outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50";
const shortcutCls =
  "font-[family-name:var(--dx-mono,ui-monospace,monospace)] text-[11px] text-[var(--dx-muted,#665b54)] opacity-85";

export function DxDropdownMenu({
  items,
  label = "Actions",
  trigger,
  onSelect,
  onCheckedChange,
  side = "bottom",
  align = "start",
  sideOffset = 6,
  disabled,
  className = "",
  ...rootProps
}: DxDropdownMenuProps) {
  return (
    <DropdownMenu.Root {...rootProps}>
      <DropdownMenu.Trigger asChild disabled={disabled}>
        {trigger ?? (
          <button
            type="button"
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] group inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] px-[11px] py-1.5 text-[12.5px] font-semibold text-[var(--dx-ink,#211c19)] outline-none transition-[border-color,box-shadow,background-color] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] disabled:cursor-not-allowed disabled:opacity-55 data-[state=open]:bg-[var(--dx-wash,#fff9f5)] motion-reduce:transition-none"
          >
            <span>{label}</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-[var(--dx-muted,#665b54)] transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        )}
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={8}
          loop
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[max(190px,var(--radix-dropdown-menu-trigger-width))] origin-[var(--radix-dropdown-menu-content-transform-origin)] overflow-y-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] p-[5px] text-[var(--dx-ink,#211c19)] shadow-[0_12px_28px_rgba(33,28,25,0.14)] outline-none transition-[opacity,scale,translate] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:scale-[0.98] starting:opacity-0 starting:data-[side=bottom]:-translate-y-1 starting:data-[side=left]:translate-x-1 starting:data-[side=right]:-translate-x-1 starting:data-[side=top]:translate-y-1 motion-reduce:transition-none ${className}`}
        >
          {items.map((entry, i) => {
            if (entry.type === "separator") {
              return (
                <DropdownMenu.Separator key={i} className="-mx-[5px] my-1 h-px bg-[var(--dx-line,#ede4dd)]" />
              );
            }
            if (entry.type === "label") {
              return (
                <DropdownMenu.Label
                  key={i}
                  className="px-[9px] pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--dx-muted,#665b54)]"
                >
                  {entry.label}
                </DropdownMenu.Label>
              );
            }
            if (entry.type === "checkbox") {
              return (
                <DropdownMenu.CheckboxItem
                  key={i}
                  checked={entry.checked}
                  disabled={entry.disabled}
                  onCheckedChange={(c) => onCheckedChange?.(entry, c === true)}
                  className={`${itemBase} gap-2 text-[var(--dx-ink,#211c19)] data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)]`}
                >
                  <span aria-hidden="true" className="inline-flex size-3.5 shrink-0 items-center justify-center text-[var(--dx-accent,#ff5722)]">
                    <DropdownMenu.ItemIndicator>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </DropdownMenu.ItemIndicator>
                  </span>
                  <span className="min-w-0 flex-1">{entry.label}</span>
                  {entry.shortcut ? <kbd className={shortcutCls}>{entry.shortcut}</kbd> : null}
                </DropdownMenu.CheckboxItem>
              );
            }
            return (
              <DropdownMenu.Item
                key={i}
                disabled={entry.disabled}
                onSelect={(event) => onSelect?.(entry, event)}
                className={`${itemBase} justify-between ${
                  entry.danger
                    ? "text-[var(--dx-danger,#c2271a)] data-[highlighted]:bg-[var(--dx-danger-bg,#fef2f2)]"
                    : "text-[var(--dx-ink,#211c19)] data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)]"
                }`}
              >
                <span className="min-w-0 flex-1">{entry.label}</span>
                {entry.shortcut ? <kbd className={shortcutCls}>{entry.shortcut}</kbd> : null}
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
