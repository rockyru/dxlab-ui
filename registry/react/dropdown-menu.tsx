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

const checkIcon = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/** Root part: holds the open state (`open` / `defaultOpen` / `onOpenChange`). */
export const DxDropdownMenuRoot = DropdownMenu.Root;
/** The element that opens the menu. Use `asChild` to render your own button. */
export const DxDropdownMenuTrigger = DropdownMenu.Trigger;
/** Groups related items (give it an aria-label or a DxDropdownMenuLabel). */
export const DxDropdownMenuGroup = DropdownMenu.Group;

/** The menu panel, rendered in a portal next to the trigger. */
export const DxDropdownMenuContent = React.forwardRef<
  React.ComponentRef<typeof DropdownMenu.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenu.Content>
>(function DxDropdownMenuContent(
  { side = "bottom", align = "start", sideOffset = 6, collisionPadding = 8, loop = true, className = "", ...props },
  ref,
) {
  return (
    <DropdownMenu.Portal>
      <DropdownMenu.Content
        ref={ref}
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        loop={loop}
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] z-[var(--dx-z-popover,75)] max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[max(190px,var(--radix-dropdown-menu-trigger-width))] origin-[var(--radix-dropdown-menu-content-transform-origin)] overflow-y-auto rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] p-[5px] text-[var(--dx-ink,#211c19)] shadow-[0_12px_28px_rgba(33,28,25,0.14)] outline-none transition-[opacity,scale,translate] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:scale-[0.98] starting:opacity-0 starting:data-[side=bottom]:-translate-y-1 starting:data-[side=left]:translate-x-1 starting:data-[side=right]:-translate-x-1 starting:data-[side=top]:translate-y-1 motion-reduce:transition-none ${className}`}
        {...props}
      />
    </DropdownMenu.Portal>
  );
});

export interface DxDropdownMenuItemProps extends React.ComponentPropsWithoutRef<typeof DropdownMenu.Item> {
  /** Red text for destructive actions. */
  danger?: boolean;
}

/** An action. Handle `onSelect`; put a DxDropdownMenuShortcut last for a key hint. */
export const DxDropdownMenuItem = React.forwardRef<React.ComponentRef<typeof DropdownMenu.Item>, DxDropdownMenuItemProps>(
  function DxDropdownMenuItem({ danger = false, className = "", ...props }, ref) {
    return (
      <DropdownMenu.Item
        ref={ref}
        className={`${itemBase} ${
          danger
            ? "text-[var(--dx-danger,#c2271a)] data-[highlighted]:bg-[var(--dx-danger-bg,#fef2f2)]"
            : "text-[var(--dx-ink,#211c19)] data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)]"
        } ${className}`}
        {...props}
      />
    );
  },
);

/** A toggle item (`checked` / `onCheckedChange`) with a check mark. */
export const DxDropdownMenuCheckboxItem = React.forwardRef<
  React.ComponentRef<typeof DropdownMenu.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenu.CheckboxItem>
>(function DxDropdownMenuCheckboxItem({ className = "", children, ...props }, ref) {
  return (
    <DropdownMenu.CheckboxItem
      ref={ref}
      className={`${itemBase} gap-2 text-[var(--dx-ink,#211c19)] data-[highlighted]:bg-[var(--dx-wash,#fff9f5)] data-[highlighted]:text-[var(--dx-accent-ink,#bd380f)] ${className}`}
      {...props}
    >
      <span aria-hidden="true" className="inline-flex size-3.5 shrink-0 items-center justify-center text-[var(--dx-accent,#ff5722)]">
        <DropdownMenu.ItemIndicator>{checkIcon}</DropdownMenu.ItemIndicator>
      </span>
      {children}
    </DropdownMenu.CheckboxItem>
  );
});

/** Small uppercase heading above a group of items. */
export const DxDropdownMenuLabel = React.forwardRef<
  React.ComponentRef<typeof DropdownMenu.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenu.Label>
>(function DxDropdownMenuLabel({ className = "", ...props }, ref) {
  return (
    <DropdownMenu.Label
      ref={ref}
      className={`px-[9px] pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--dx-muted,#665b54)] ${className}`}
      {...props}
    />
  );
});

export const DxDropdownMenuSeparator = React.forwardRef<
  React.ComponentRef<typeof DropdownMenu.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenu.Separator>
>(function DxDropdownMenuSeparator({ className = "", ...props }, ref) {
  return <DropdownMenu.Separator ref={ref} className={`-mx-[5px] my-1 h-px bg-[var(--dx-line,#ede4dd)] ${className}`} {...props} />;
});

/** Key hint at the end of an item. */
export function DxDropdownMenuShortcut({ className = "", ...props }: React.HTMLAttributes<HTMLElement>) {
  return <kbd className={`ml-auto ${shortcutCls} ${className}`} {...props} />;
}

const triggerButtonCls =
  "supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] group inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] px-[11px] py-1.5 text-[12.5px] font-semibold text-[var(--dx-ink,#211c19)] outline-none transition-[border-color,box-shadow,background-color] hover:border-[var(--dx-accent-secondary,#ff9254)] focus-visible:border-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] disabled:cursor-not-allowed disabled:opacity-55 data-[state=open]:bg-[var(--dx-wash,#fff9f5)] motion-reduce:transition-none";

/**
 * Ready-made menu from an `items` array. For custom items, groups or
 * trigger markup, compose the DxDropdownMenu* parts instead.
 */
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
    <DxDropdownMenuRoot {...rootProps}>
      <DxDropdownMenuTrigger asChild disabled={disabled}>
        {trigger ?? (
          <button type="button" className={triggerButtonCls}>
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
      </DxDropdownMenuTrigger>
      <DxDropdownMenuContent side={side} align={align} sideOffset={sideOffset} className={className}>
        {items.map((entry, i) => {
          if (entry.type === "separator") return <DxDropdownMenuSeparator key={i} />;
          if (entry.type === "label") return <DxDropdownMenuLabel key={i}>{entry.label}</DxDropdownMenuLabel>;
          if (entry.type === "checkbox") {
            return (
              <DxDropdownMenuCheckboxItem
                key={i}
                checked={entry.checked}
                disabled={entry.disabled}
                onCheckedChange={(c) => onCheckedChange?.(entry, c === true)}
              >
                <span className="min-w-0 flex-1">{entry.label}</span>
                {entry.shortcut ? <DxDropdownMenuShortcut>{entry.shortcut}</DxDropdownMenuShortcut> : null}
              </DxDropdownMenuCheckboxItem>
            );
          }
          return (
            <DxDropdownMenuItem
              key={i}
              danger={entry.danger}
              disabled={entry.disabled}
              onSelect={(event) => onSelect?.(entry, event)}
            >
              <span className="min-w-0 flex-1">{entry.label}</span>
              {entry.shortcut ? <DxDropdownMenuShortcut>{entry.shortcut}</DxDropdownMenuShortcut> : null}
            </DxDropdownMenuItem>
          );
        })}
      </DxDropdownMenuContent>
    </DxDropdownMenuRoot>
  );
}
