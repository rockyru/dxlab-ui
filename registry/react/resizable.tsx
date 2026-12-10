"use client";

import * as React from "react";
import { Group, Panel, Separator } from "react-resizable-panels";

export interface DxResizablePanel {
  id: string;
  /** Names the panel region and its resize handle. Defaults to id. */
  label?: string;
  /** Sizes are percentages of the group. */
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  /** Let the panel snap shut below minSize. */
  collapsible?: boolean;
  collapsedSize?: number;
  content?: React.ReactNode;
}

export interface DxResizableProps {
  panels: DxResizablePanel[];
  direction?: "horizontal" | "vertical";
  /** Group height, e.g. "320px". The group fills it. */
  height?: string;
  /** Show a grip on each handle. */
  withHandle?: boolean;
  /** Panel sizes in percent, in panel order. */
  onLayout?: (sizes: number[]) => void;
  className?: string;
}

// react-resizable-panels reads plain numbers as pixels; our API is in percent.
const pct = (n: number | undefined) => (n == null ? undefined : `${n}%`);

export function DxResizable({
  panels,
  direction = "horizontal",
  height = "280px",
  withHandle = true,
  onLayout,
  className = "",
}: DxResizableProps) {
  const uid = React.useId();
  const idOf = (p: DxResizablePanel) => `${uid}-${p.id}`;
  const nameOf = (p: DxResizablePanel) => p.label ?? p.id;
  const vertical = direction === "vertical";

  return (
    <div
      data-direction={direction}
      style={{ height }}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full overflow-hidden rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] ${className}`}
    >
      <Group
        orientation={direction}
        className="size-full"
        onLayoutChange={onLayout ? (layout) => onLayout(panels.map((p) => layout[idOf(p)] ?? 0)) : undefined}
      >
        {panels.map((panel, i) => (
          <React.Fragment key={panel.id}>
            {i > 0 ? (
              <Separator
                aria-label={`Resize ${nameOf(panels[i - 1]!)} and ${nameOf(panel)}`}
                className={`relative flex flex-none items-center justify-center bg-[var(--dx-line,#ede4dd)] transition-colors after:absolute after:content-[''] hover:bg-[var(--dx-accent,#ff5722)] focus-visible:bg-[var(--dx-accent,#ff5722)] focus-visible:shadow-[0_0_0_2px_var(--dx-accent-soft,#ffe2d2)] focus-visible:outline-none motion-reduce:transition-none ${
                  vertical ? "h-px after:inset-x-0 after:-inset-y-1" : "w-px after:inset-y-0 after:-inset-x-1"
                }`}
              >
                {withHandle ? (
                  <span
                    aria-hidden="true"
                    className={`supports-[corner-shape:squircle]:rounded-[calc(4px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] relative z-[1] flex h-5 w-3 items-center justify-center rounded-[4px] border border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-paper,#fff)] text-[var(--dx-muted,#665b54)] ${vertical ? "rotate-90" : ""}`}
                  >
                    <svg width="6" height="14" viewBox="0 0 6 14" fill="currentColor">
                      <circle cx="1.5" cy="2.5" r="1" />
                      <circle cx="4.5" cy="2.5" r="1" />
                      <circle cx="1.5" cy="7" r="1" />
                      <circle cx="4.5" cy="7" r="1" />
                      <circle cx="1.5" cy="11.5" r="1" />
                      <circle cx="4.5" cy="11.5" r="1" />
                    </svg>
                  </span>
                ) : null}
              </Separator>
            ) : null}
            <Panel
              id={idOf(panel)}
              defaultSize={pct(panel.defaultSize)}
              minSize={pct(panel.minSize)}
              maxSize={pct(panel.maxSize)}
              collapsible={panel.collapsible}
              collapsedSize={pct(panel.collapsedSize)}
              className="min-h-0 min-w-0"
            >
              {/* Scrolls instead of the panel, and is focusable so overflowing content can be scrolled from the keyboard. */}
              <div
                tabIndex={0}
                role="region"
                aria-label={nameOf(panel)}
                className="h-full overflow-auto focus-visible:shadow-[inset_0_0_0_2px_var(--dx-accent-soft,#ffe2d2)] focus-visible:outline-none"
              >
                {panel.content}
              </div>
            </Panel>
          </React.Fragment>
        ))}
      </Group>
    </div>
  );
}
