"use client";

import * as React from "react";
import { Menubar } from "radix-ui";

export interface DxMenubarAction {
  type?: "item";
  label: string;
  value?: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
}
export interface DxMenubarCheckbox {
  type: "checkbox";
  label: string;
  value?: string;
  /** Controlled: update it from the checked-change handler, or the item will not toggle. */
  checked: boolean;
  shortcut?: string;
  disabled?: boolean;
}
export interface DxMenubarSeparator {
  type: "separator";
}
export interface DxMenubarLabel {
  type: "label";
  label: string;
}
export type DxMenubarEntry = DxMenubarAction | DxMenubarCheckbox | DxMenubarSeparator | DxMenubarLabel;

export interface DxMenubarMenu {
  label: string;
  /** Identifies the menu (and is the open-state value); defaults to the label, so give it when labels repeat. */
  value?: string;
  items: DxMenubarEntry[];
  disabled?: boolean;
}

export interface DxMenubarProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Menubar.Root>, "children" | "onSelect"> {
  menus: DxMenubarMenu[];
  onSelect?: (item: DxMenubarAction, menu: DxMenubarMenu, event: Event) => void;
  onCheckedChange?: (item: DxMenubarCheckbox, checked: boolean) => void;
}

const itemBase =
  "supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex w-full cursor-default select-none items-center gap-4 rounded-[var(--dx-radius-sm,5px)] px-[9px] py-1.5 text-[12.5px] leading-[1.35] outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50";
const shortcutCls =
  "font-[family-name:var(--dx-mono,ui-monospace,monospace)] text-[11px] text-[var(--dx-muted,#665b54)] opacity-85";

export function DxMenubar({ menus, onSelect, onCheckedChange, className = "", ...rootProps }: DxMenubarProps) {
  return (
    <Menubar.Root
      loop
      {...rootProps}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex items-center gap-0.5 rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] p-[3px] ${className}`}
    >
      {menus.map((menu) => (
        <Menubar.Menu key={menu.value ?? menu.label} value={menu.value ?? menu.label}>
          <Menubar.Trigger
            disabled={menu.disabled}
            className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] cursor-default select-none rounded-[var(--dx-radius-sm,5px)] border-0 bg-transparent px-2.5 py-[5px] text-[12.5px] font-[580] text-[var(--dx-ink,#211c19)] outline-none focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] data-[disabled]:opacity-50 data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[state=open]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)] data-[state=open]:text-[var(--dx-accent-ink,#bd380f)]"
          >
            {menu.label}
          </Menubar.Trigger>
          <Menubar.Portal>
            <Menubar.Content
              align="start"
              sideOffset={6}
              collisionPadding={8}
              loop
              className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-popover,75)] max-h-[var(--radix-menubar-content-available-height)] min-w-[210px] origin-[var(--radix-menubar-content-transform-origin)] overflow-y-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] p-[5px] text-[var(--dx-ink,#211c19)] shadow-[0_12px_28px_rgba(33,28,25,0.14)] outline-none transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:scale-[0.97] starting:opacity-0 motion-reduce:transition-none"
            >
              {menu.items.map((entry, i) => {
                if (entry.type === "separator") {
                  return <Menubar.Separator key={i} className="-mx-[5px] my-1 h-px bg-[var(--dx-line,#ede4dd)]" />;
                }
                if (entry.type === "label") {
                  return (
                    <Menubar.Label
                      key={i}
                      className="px-[9px] pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--dx-muted,#665b54)]"
                    >
                      {entry.label}
                    </Menubar.Label>
                  );
                }
                if (entry.type === "checkbox") {
                  return (
                    <Menubar.CheckboxItem
                      key={i}
                      checked={entry.checked}
                      disabled={entry.disabled}
                      onCheckedChange={(c) => onCheckedChange?.(entry, c === true)}
                      className={`${itemBase} gap-2 text-[var(--dx-ink,#211c19)] data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)]`}
                    >
                      <span aria-hidden="true" className="inline-flex size-3.5 shrink-0 items-center justify-center text-[var(--dx-accent,#ff5722)]">
                        <Menubar.ItemIndicator>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        </Menubar.ItemIndicator>
                      </span>
                      <span className="min-w-0 flex-1">{entry.label}</span>
                      {entry.shortcut ? <kbd className={shortcutCls}>{entry.shortcut}</kbd> : null}
                    </Menubar.CheckboxItem>
                  );
                }
                return (
                  <Menubar.Item
                    key={i}
                    disabled={entry.disabled}
                    onSelect={(event) => onSelect?.(entry, menu, event)}
                    className={`${itemBase} justify-between ${
                      entry.danger
                        ? "text-[var(--dx-danger,#c2271a)] data-[highlighted]:bg-[var(--dx-danger-bg,#fef2f2)]"
                        : "text-[var(--dx-ink,#211c19)] data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)]"
                    }`}
                  >
                    <span className="min-w-0 flex-1">{entry.label}</span>
                    {entry.shortcut ? <kbd className={shortcutCls}>{entry.shortcut}</kbd> : null}
                  </Menubar.Item>
                );
              })}
            </Menubar.Content>
          </Menubar.Portal>
        </Menubar.Menu>
      ))}
    </Menubar.Root>
  );
}
