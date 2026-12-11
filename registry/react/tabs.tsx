"use client";

import * as React from "react";
import { Tabs } from "radix-ui";

type TabsVariant = "underline" | "pills";
type TabsSize = "sm" | "md";

const TabsStyle = React.createContext<{ variant: TabsVariant; size: TabsSize }>({
  variant: "underline",
  size: "md",
});

export interface DxTabsRootProps extends React.ComponentPropsWithoutRef<typeof Tabs.Root> {
  variant?: TabsVariant;
  size?: TabsSize;
  /** Shrink to the tab row's width and drop the gap above the panels. */
  inline?: boolean;
}

/** Root part: holds the active value (`value` / `defaultValue` / `onValueChange`) and the look. */
export const DxTabsRoot = React.forwardRef<React.ComponentRef<typeof Tabs.Root>, DxTabsRootProps>(
  function DxTabsRoot({ variant = "underline", size = "md", inline = false, className = "", ...props }, ref) {
    const style = React.useMemo(() => ({ variant, size }), [variant, size]);
    return (
      <TabsStyle.Provider value={style}>
        <Tabs.Root
          ref={ref}
          data-variant={variant}
          data-size={size}
          className={`flex flex-col ${inline ? "w-auto max-w-full gap-0" : "w-full gap-3.5"} ${className}`}
          {...props}
        />
      </TabsStyle.Provider>
    );
  },
);

/** The row of tabs. Give it an aria-label. */
export const DxTabsList = React.forwardRef<
  React.ComponentRef<typeof Tabs.List>,
  React.ComponentPropsWithoutRef<typeof Tabs.List>
>(function DxTabsList({ className = "", loop = true, ...props }, ref) {
  const { variant, size } = React.useContext(TabsStyle);
  return (
    <Tabs.List
      ref={ref}
      loop={loop}
      className={`flex items-center overflow-x-auto ${size === "sm" ? "gap-1" : "gap-1.5"} ${
        variant === "pills" ? "" : "border-b border-[var(--dx-line,#ede4dd)]"
      } ${className}`}
      {...props}
    />
  );
});

/** One tab. Put a DxTabsBadge inside for a count. */
export const DxTabsTrigger = React.forwardRef<
  React.ComponentRef<typeof Tabs.Trigger>,
  React.ComponentPropsWithoutRef<typeof Tabs.Trigger>
>(function DxTabsTrigger({ className = "", ...props }, ref) {
  const { variant, size } = React.useContext(TabsStyle);
  const sm = size === "sm";
  const look =
    variant === "pills"
      ? `rounded-full ${sm ? "px-[9px] py-1" : "px-3 py-1.5"} data-[state=active]:bg-[var(--dx-ink,#211c19)] data-[state=active]:text-[var(--dx-paper,#fff)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)]`
      : `rounded-[var(--dx-radius-sm,5px)] ${sm ? "px-2 pb-1.5 pt-[5px]" : "px-3 pb-2.5 pt-[9px]"} after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[var(--dx-accent,#ff5722)] after:transition-transform after:duration-200 motion-reduce:after:transition-none data-[state=active]:after:scale-x-100 focus-visible:shadow-[inset_0_0_0_2px_var(--dx-accent-soft,#ffe2d2)]`;
  return (
    <Tabs.Trigger
      ref={ref}
      className={`group relative inline-flex items-center gap-[7px] whitespace-nowrap font-[560] text-[var(--dx-muted,#665b54)] outline-none transition-[color,background-color,box-shadow] motion-reduce:transition-none hover:text-[var(--dx-ink,#211c19)] data-[state=active]:font-[630] data-[state=active]:text-[var(--dx-ink,#211c19)] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 ${
        sm ? "text-[12.5px]" : "text-[13px]"
      } ${look} ${className}`}
      {...props}
    />
  );
});

/** Small count pill inside a DxTabsTrigger. */
export function DxTabsBadge({ className = "", ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  const { variant } = React.useContext(TabsStyle);
  return (
    <span
      className={`rounded-full border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-surface-subtle,#faf8f6)] px-1.5 py-px text-[11px] font-[560] text-[var(--dx-muted,#665b54)] ${
        variant === "pills"
          ? "group-data-[state=active]:border-transparent group-data-[state=active]:bg-[color-mix(in_srgb,var(--dx-on-accent,#fff)_15%,transparent)] group-data-[state=active]:text-inherit"
          : ""
      } ${className}`}
      {...props}
    />
  );
}

/** The panel shown while its `value` is active. */
export const DxTabsContent = React.forwardRef<
  React.ComponentRef<typeof Tabs.Content>,
  React.ComponentPropsWithoutRef<typeof Tabs.Content>
>(function DxTabsContent({ className = "", ...props }, ref) {
  return (
    <Tabs.Content
      ref={ref}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-[var(--dx-radius-md,8px)] text-[13px] leading-relaxed text-[var(--dx-ink,#211c19)] outline-none focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] ${className}`}
      {...props}
    />
  );
});

export interface DxTabItem {
  value: string;
  label: string;
  badge?: string | number;
  disabled?: boolean;
}

export interface DxTabsProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Tabs.Root>, "children" | "asChild"> {
  items: (string | DxTabItem)[];
  /** Panel content keyed by item value. Items without an entry render no panel. */
  panels?: Partial<Record<string, React.ReactNode>>;
  variant?: TabsVariant;
  size?: TabsSize;
  inline?: boolean;
  "aria-label"?: string;
}

/**
 * Ready-made tabs from an `items` array. For custom triggers or panels,
 * compose DxTabsRoot, DxTabsList, DxTabsTrigger and DxTabsContent instead.
 */
export function DxTabs({
  items,
  panels,
  defaultValue,
  variant = "underline",
  size = "md",
  activationMode = "automatic",
  "aria-label": ariaLabel = "Section tabs",
  ...props
}: DxTabsProps) {
  const tabs = items.map((it) => (typeof it === "string" ? { value: it, label: it } : it));
  return (
    <DxTabsRoot
      defaultValue={defaultValue ?? tabs[0]?.value}
      variant={variant}
      size={size}
      activationMode={activationMode}
      {...props}
    >
      <DxTabsList aria-label={ariaLabel}>
        {tabs.map((it) => (
          <DxTabsTrigger key={it.value} value={it.value} disabled={it.disabled}>
            <span>{it.label}</span>
            {it.badge !== undefined ? <DxTabsBadge>{it.badge}</DxTabsBadge> : null}
          </DxTabsTrigger>
        ))}
      </DxTabsList>
      {tabs.map((it) =>
        panels?.[it.value] !== undefined ? (
          <DxTabsContent key={it.value} value={it.value}>
            {panels[it.value]}
          </DxTabsContent>
        ) : null,
      )}
    </DxTabsRoot>
  );
}
