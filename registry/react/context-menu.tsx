"use client";

import * as React from "react";
import { ContextMenu } from "radix-ui";

export interface DxContextMenuAction {
  type?: "item";
  label: string;
  value?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
}
export interface DxContextMenuCheckbox {
  type: "checkbox";
  label: string;
  value?: string;
  checked: boolean;
  shortcut?: string;
  disabled?: boolean;
}
export interface DxContextMenuSeparator {
  type: "separator";
}
export interface DxContextMenuLabel {
  type: "label";
  label: string;
}
export type DxContextMenuEntry =
  | DxContextMenuAction
  | DxContextMenuCheckbox
  | DxContextMenuSeparator
  | DxContextMenuLabel;

export interface DxContextMenuProps
  extends Omit<React.ComponentPropsWithoutRef<typeof ContextMenu.Root>, "children"> {
  items: DxContextMenuEntry[];
  /** The area that opens the menu on right-click (rendered with `asChild`, so pass one element). */
  children: React.ReactElement;
  onSelect?: (item: DxContextMenuAction, event: Event) => void;
  onCheckedChange?: (item: DxContextMenuCheckbox, checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

const itemBase =
  "supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex w-full cursor-default select-none items-center gap-4 rounded-[var(--dx-radius-sm,5px)] px-[9px] py-1.5 text-[12.5px] leading-[1.35] outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50";
const shortcutCls =
  "font-[family-name:var(--dx-mono,ui-monospace,monospace)] text-[11px] text-[var(--dx-muted,#665b54)] opacity-85";

export function DxContextMenu({
  items,
  children,
  onSelect,
  onCheckedChange,
  disabled,
  className = "",
  ...rootProps
}: DxContextMenuProps) {
  return (
    <ContextMenu.Root {...rootProps}>
      <ContextMenu.Trigger asChild disabled={disabled}>
        {children}
      </ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Content
          collisionPadding={8}
          loop
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-popover,75)] max-h-[var(--radix-context-menu-content-available-height)] min-w-[200px] origin-[var(--radix-context-menu-content-transform-origin)] overflow-y-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] p-[5px] text-[var(--dx-ink,#211c19)] shadow-[0_12px_28px_rgba(33,28,25,0.14)] outline-none transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:scale-[0.97] starting:opacity-0 motion-reduce:transition-none ${className}`}
        >
          {items.map((entry, i) => {
            if (entry.type === "separator") {
              return <ContextMenu.Separator key={i} className="-mx-[5px] my-1 h-px bg-[var(--dx-line,#ede4dd)]" />;
            }
            if (entry.type === "label") {
              return (
                <ContextMenu.Label
                  key={i}
                  className="px-[9px] pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--dx-muted,#665b54)]"
                >
                  {entry.label}
                </ContextMenu.Label>
              );
            }
            if (entry.type === "checkbox") {
              return (
                <ContextMenu.CheckboxItem
                  key={i}
                  checked={entry.checked}
                  disabled={entry.disabled}
                  onCheckedChange={(c) => onCheckedChange?.(entry, c === true)}
                  className={`${itemBase} gap-2 text-[var(--dx-ink,#211c19)] data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)]`}
                >
                  <span aria-hidden="true" className="inline-flex size-3.5 shrink-0 items-center justify-center text-[var(--dx-accent,#ff5722)]">
                    <ContextMenu.ItemIndicator>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </ContextMenu.ItemIndicator>
                  </span>
                  <span className="min-w-0 flex-1">{entry.label}</span>
                  {entry.shortcut ? <kbd className={shortcutCls}>{entry.shortcut}</kbd> : null}
                </ContextMenu.CheckboxItem>
              );
            }
            return (
              <ContextMenu.Item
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
              </ContextMenu.Item>
            );
          })}
        </ContextMenu.Content>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}
