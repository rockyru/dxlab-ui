"use client";

import * as React from "react";
import { Accordion } from "radix-ui";

export interface DxAccordionEntry {
  /** Stable key for value/defaultValue. Defaults to the 1-based index ("1", "2", ...). */
  value?: string;
  title: string;
  /** Panel content; plain text or any React node. */
  body?: React.ReactNode;
  disabled?: boolean;
}

/** @deprecated Renamed to DxAccordionEntry; DxAccordionItem is now the item part. */
export type DxAccordionItem = DxAccordionEntry;

interface DxAccordionBaseProps {
  items: DxAccordionEntry[];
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

/** Root part: `type="single"` (with `collapsible`) or `type="multiple"`, plus value / defaultValue / onValueChange. */
export const DxAccordionRoot = React.forwardRef<
  React.ComponentRef<typeof Accordion.Root>,
  React.ComponentPropsWithoutRef<typeof Accordion.Root>
>(function DxAccordionRoot({ className = "", children, ...props }, ref) {
  return (
    <Accordion.Root ref={ref} className={`flex w-full flex-col gap-2 ${className}`} {...props}>
      <style href="dx-accordion-keyframes" precedence="default">
        {keyframes}
      </style>
      {children}
    </Accordion.Root>
  );
});

/** One section: a DxAccordionTrigger and a DxAccordionContent. */
export const DxAccordionItem = React.forwardRef<
  React.ComponentRef<typeof Accordion.Item>,
  React.ComponentPropsWithoutRef<typeof Accordion.Item>
>(function DxAccordionItem({ className = "", ...props }, ref) {
  return (
    <Accordion.Item
      ref={ref}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-[var(--dx-radius-lg,10px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] transition-[border-color,background-color] duration-150 motion-reduce:transition-none hover:border-[var(--dx-border-strong,#d9ccc3)] data-[state=open]:bg-[var(--dx-surface-subtle,#faf8f6)] data-[disabled]:opacity-55 ${className}`}
      {...props}
    />
  );
});

export interface DxAccordionTriggerProps extends React.ComponentPropsWithoutRef<typeof Accordion.Trigger> {
  /** Number shown before the title, e.g. "01". */
  index?: string;
  /** Heading level of the wrapping heading. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

/** The heading button that opens and closes its item. */
export const DxAccordionTrigger = React.forwardRef<
  React.ComponentRef<typeof Accordion.Trigger>,
  DxAccordionTriggerProps
>(function DxAccordionTrigger({ index, headingLevel = 3, className = "", children, ...props }, ref) {
  const Heading = `h${headingLevel}` as const;
  return (
    <Accordion.Header asChild>
      <Heading className="m-0">
        <Accordion.Trigger
          ref={ref}
          className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-lg,10px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] group flex w-full cursor-pointer items-center gap-3 rounded-[var(--dx-radius-lg,10px)] px-3.5 py-3 text-left text-[13.5px] font-[620] text-[var(--dx-ink,#211c19)] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)] data-[disabled]:cursor-not-allowed ${className}`}
          {...props}
        >
          {index ? (
            <span
              aria-hidden="true"
              className="flex-none text-[11.5px] font-semibold tabular-nums text-[var(--dx-accent-ink,#bd380f)]"
            >
              {index}
            </span>
          ) : null}
          <span className="flex-1">{children}</span>
          <span
            aria-hidden="true"
            className="inline-grid size-[22px] flex-none place-items-center rounded-full text-[var(--dx-muted,#665b54)] transition-transform duration-200 motion-reduce:transition-none group-data-[state=open]:rotate-180 group-data-[state=open]:text-[var(--dx-ink,#211c19)]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </Accordion.Trigger>
      </Heading>
    </Accordion.Header>
  );
});

export interface DxAccordionContentProps extends React.ComponentPropsWithoutRef<typeof Accordion.Content> {
  /** Indent the text to line up with a numbered trigger's title. */
  inset?: boolean;
}

/** The collapsible panel. */
export const DxAccordionContent = React.forwardRef<
  React.ComponentRef<typeof Accordion.Content>,
  DxAccordionContentProps
>(function DxAccordionContent({ inset = false, className = "", children, ...props }, ref) {
  return (
    <Accordion.Content
      ref={ref}
      className="overflow-hidden data-[state=closed]:animate-[dx-accordion-up_160ms_ease-out] data-[state=open]:animate-[dx-accordion-down_200ms_cubic-bezier(0.16,1,0.3,1)] motion-reduce:animate-none"
      {...props}
    >
      <div
        className={`px-3.5 pb-3.5 text-[13px] leading-relaxed text-[var(--dx-muted,#665b54)] ${inset ? "pl-[38px]" : ""} ${className}`}
      >
        {children}
      </div>
    </Accordion.Content>
  );
});

/**
 * Ready-made accordion from an `items` array. For custom headers or panels,
 * compose DxAccordionRoot, DxAccordionItem, DxAccordionTrigger and DxAccordionContent.
 */
export function DxAccordion(props: DxAccordionProps) {
  const { items, numbered = true, disabled, className = "" } = props;

  const children = items.map((it, i) => {
    const key = it.value ?? String(i + 1);
    return (
      <DxAccordionItem key={key} value={key} disabled={it.disabled}>
        <DxAccordionTrigger index={numbered ? String(i + 1).padStart(2, "0") : undefined}>{it.title}</DxAccordionTrigger>
        <DxAccordionContent inset={numbered}>{it.body}</DxAccordionContent>
      </DxAccordionItem>
    );
  });

  return props.type === "multiple" ? (
    <DxAccordionRoot
      type="multiple"
      value={props.value}
      defaultValue={props.defaultValue}
      onValueChange={props.onValueChange}
      disabled={disabled}
      className={className}
    >
      {children}
    </DxAccordionRoot>
  ) : (
    <DxAccordionRoot
      type="single"
      value={props.value}
      defaultValue={props.defaultValue}
      onValueChange={props.onValueChange}
      collapsible={props.collapsible ?? true}
      disabled={disabled}
      className={className}
    >
      {children}
    </DxAccordionRoot>
  );
}
