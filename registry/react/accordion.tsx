"use client";

import * as React from "react";
import { Accordion } from "radix-ui";

export interface DxAccordionItem {
  /** Stable key for value/defaultValue. Defaults to the 1-based index ("1", "2", ...). */
  value?: string;
  title: string;
  /** Panel content; plain text or any React node. */
  body?: React.ReactNode;
  disabled?: boolean;
}

interface DxAccordionBaseProps {
  items: DxAccordionItem[];
  numbered?: boolean;
  disabled?: boolean;
  className?: string;
}

export type DxAccordionProps = DxAccordionBaseProps &
  (
    | {
        type?: "single";
        value?: string;
        defaultValue?: string;
        onValueChange?: (value: string) => void;
        collapsible?: boolean;
      }
    | {
        type: "multiple";
        value?: string[];
        defaultValue?: string[];
        onValueChange?: (value: string[]) => void;
      }
  );

// Height keyframes driven by Radix's measured --radix-accordion-content-height.
// React 19 hoists and dedupes this <style> by href.
const keyframes = `@keyframes dx-accordion-down{from{height:0}to{height:var(--radix-accordion-content-height)}}@keyframes dx-accordion-up{from{height:var(--radix-accordion-content-height)}to{height:0}}`;

export function DxAccordion(props: DxAccordionProps) {
  const { items, numbered = true, disabled, className = "" } = props;
  const rootClass = `flex w-full flex-col gap-2 ${className}`;

  const children = items.map((it, i) => {
    const key = it.value ?? String(i + 1);
    return (
      <Accordion.Item
        key={key}
        value={key}
        disabled={it.disabled}
        className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] transition-[border-color,background-color] duration-150 motion-reduce:transition-none hover:border-[var(--dx-border-strong,#d9ccc3)] data-[state=open]:bg-[var(--dx-surface-subtle,#faf8f6)] data-[disabled]:opacity-55"
      >
        <Accordion.Header asChild>
          <h3 className="m-0">
            <Accordion.Trigger className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] group flex w-full cursor-pointer items-center gap-3 rounded-[var(--dx-radius-lg,10px)] px-3.5 py-3 text-left text-[13.5px] font-[620] text-[var(--dx-ink,#211c19)] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)] data-[disabled]:cursor-not-allowed">
              {numbered ? (
                <span
                  aria-hidden="true"
                  className="flex-none text-[11.5px] font-semibold tabular-nums text-[var(--dx-accent-ink,#bd380f)]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : null}
              <span className="flex-1">{it.title}</span>
              <span
                aria-hidden="true"
                className="inline-grid size-[22px] flex-none place-items-center rounded-full text-[var(--dx-muted,#665b54)] transition-transform duration-200 motion-reduce:transition-none group-data-[state=open]:rotate-180 group-data-[state=open]:text-[var(--dx-ink,#211c19)]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </Accordion.Trigger>
          </h3>
        </Accordion.Header>
        <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[dx-accordion-up_160ms_ease-out] data-[state=open]:animate-[dx-accordion-down_200ms_cubic-bezier(0.16,1,0.3,1)] motion-reduce:animate-none">
          <div
            className={`px-3.5 pb-3.5 text-[13px] leading-relaxed text-[var(--dx-muted,#665b54)] ${
              numbered ? "pl-[38px]" : ""
            }`}
          >
            {it.body}
          </div>
        </Accordion.Content>
      </Accordion.Item>
    );
  });

  return (
    <>
      <style href="dx-accordion-keyframes" precedence="default">
        {keyframes}
      </style>
      {props.type === "multiple" ? (
        <Accordion.Root
          type="multiple"
          value={props.value}
          defaultValue={props.defaultValue}
          onValueChange={props.onValueChange}
          disabled={disabled}
          className={rootClass}
        >
          {children}
        </Accordion.Root>
      ) : (
        <Accordion.Root
          type="single"
          value={props.value}
          defaultValue={props.defaultValue}
          onValueChange={props.onValueChange}
          collapsible={props.collapsible ?? true}
          disabled={disabled}
          className={rootClass}
        >
          {children}
        </Accordion.Root>
      )}
    </>
  );
}
