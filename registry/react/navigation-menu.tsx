"use client";

import * as React from "react";
import { NavigationMenu } from "radix-ui";

export interface DxNavigationMenuLink {
  label: string;
  href: string;
  description?: string;
  /** Marks the current page (aria-current="page"). */
  active?: boolean;
}
/** A top-level item is either a plain link (href) or a trigger for a panel of links (children). */
/** value identifies the item (and is the open-state value); it defaults to the label, so give it when labels repeat. */
export type DxNavigationMenuItem =
  | { label: string; value?: string; href: string; active?: boolean; children?: undefined }
  | { label: string; value?: string; children: DxNavigationMenuLink[]; href?: undefined; active?: undefined };

export interface DxNavigationMenuProps
  extends Omit<React.ComponentPropsWithoutRef<typeof NavigationMenu.Root>, "children"> {
  items: DxNavigationMenuItem[];
  /** Accessible name of the <nav> landmark. */
  "aria-label"?: string;
  /** Runs on a link click, before the browser follows it. Call event.preventDefault() to route it yourself. */
  onNavigate?: (link: DxNavigationMenuLink | DxNavigationMenuItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

const triggerCls =
  "group supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] inline-flex cursor-pointer items-center gap-[5px] rounded-[var(--dx-radius-sm,5px)] border-0 bg-transparent px-[11px] py-[7px] text-[13px] font-[580] text-[var(--dx-ink,#211c19)] no-underline transition-colors hover:bg-[var(--dx-wash,#fff9f5)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] focus-visible:outline-none data-[active]:text-[var(--dx-accent-ink,#bd380f)] data-[state=open]:bg-[var(--dx-wash,#fff9f5)] data-[state=open]:text-[var(--dx-accent-ink,#bd380f)] motion-reduce:transition-none";

export function DxNavigationMenu({
  items,
  onNavigate,
  "aria-label": ariaLabel = "Main",
  className = "",
  value: valueProp,
  defaultValue = "",
  onValueChange,
  ...rootProps
}: DxNavigationMenuProps) {
  const rootRef = React.useRef<HTMLElement>(null);
  const [valueState, setValueState] = React.useState(defaultValue);
  const value = valueProp ?? valueState;
  const setValue = (v: string) => {
    setValueState(v);
    onValueChange?.(v);
  };

  // Panels hang from their trigger; shift one left if it would run past the viewport's right edge.
  React.useEffect(() => {
    if (!value) return;
    const place = () => {
      const panel = rootRef.current?.querySelector<HTMLElement>("[data-dx-nav-panel][data-state='open']");
      if (!panel) return;
      panel.style.left = "0px";
      const rect = panel.getBoundingClientRect();
      const overflow = rect.right - (document.documentElement.clientWidth - 8);
      if (overflow > 0) panel.style.left = `${-Math.min(overflow, rect.left - 8)}px`;
    };
    const frame = requestAnimationFrame(place);
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
    };
  }, [value]);

  return (
    <NavigationMenu.Root
      {...rootProps}
      ref={rootRef}
      value={value}
      onValueChange={setValue}
      aria-label={ariaLabel}
      className={`relative ${className}`}
    >
      <NavigationMenu.List className="m-0 flex list-none items-center gap-0.5 p-0">
        {/* Skip items that would render as a dead link: no href and no child links. */}
        {items.filter((item) => item.href || item.children?.length).map((item) => (
          <NavigationMenu.Item key={item.value ?? item.label} value={item.value ?? item.label} className="relative">
            {item.children?.length ? (
              <>
                <NavigationMenu.Trigger className={triggerCls}>
                  {item.label}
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
                </NavigationMenu.Trigger>
                <NavigationMenu.Content data-dx-nav-panel="" className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] absolute left-0 top-[calc(100%+6px)] z-50 rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] p-1.5 text-[var(--dx-ink,#211c19)] shadow-[0_12px_28px_rgba(33,28,25,0.14)] transition-[opacity,translate] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] starting:-translate-y-1 starting:opacity-0 motion-reduce:transition-none">
                  <ul
                    className={`m-0 grid list-none gap-0.5 p-0 ${
                      item.children.length > 3
                        ? "w-[min(460px,calc(100vw-32px))] grid-cols-1 min-[521px]:grid-cols-2"
                        : "w-[min(280px,calc(100vw-32px))] grid-cols-1"
                    }`}
                  >
                    {item.children.map((link, i) => (
                      <li key={i}>
                        <NavigationMenu.Link
                          href={link.href}
                          active={link.active}
                          onClick={(event) => onNavigate?.(link, event)}
                          className="group/card supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-[3px] rounded-[var(--dx-radius-sm,5px)] px-2.5 py-[9px] text-[var(--dx-ink,#211c19)] no-underline transition-colors hover:bg-[var(--dx-wash,#fff9f5)] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] focus-visible:outline-none motion-reduce:transition-none"
                        >
                          <span className="text-[13px] font-[620] group-data-[active]/card:text-[var(--dx-accent-ink,#bd380f)]">{link.label}</span>
                          {link.description ? (
                            <span className="text-[12px] leading-[1.45] text-[var(--dx-muted,#665b54)]">{link.description}</span>
                          ) : null}
                        </NavigationMenu.Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenu.Content>
              </>
            ) : (
              <NavigationMenu.Link
                href={item.href}
                active={item.active}
                onClick={(event) => onNavigate?.(item, event)}
                className={triggerCls}
              >
                {item.label}
              </NavigationMenu.Link>
            )}
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
