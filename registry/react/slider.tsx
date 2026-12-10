"use client";

import * as React from "react";
import { Slider } from "radix-ui";

export interface DxSliderProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof Slider.Root>,
    "value" | "defaultValue" | "onValueChange" | "onValueCommit" | "children" | "asChild"
  > {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  onValueCommit?: (value: number) => void;
  label?: string;
  description?: string;
  unit?: string;
  "aria-label"?: string;
}

export function DxSlider({
  value,
  defaultValue = 0,
  onValueChange,
  onValueCommit,
  label,
  description,
  unit = "",
  min = 0,
  max = 100,
  step = 1,
  id,
  className = "",
  disabled,
  "aria-label": ariaLabel,
  ...props
}: DxSliderProps) {
  const autoId = React.useId();
  const thumbId = id ?? autoId;
  const [inner, setInner] = React.useState(defaultValue);
  const current = value ?? inner;
  const readout = `${current}${unit}`;

  return (
    <div
      data-disabled={disabled ? "" : undefined}
      className={`flex w-full flex-col gap-2 data-[disabled]:opacity-55 ${className}`}
    >
      {label || description ? (
        <div className="flex items-baseline justify-between gap-2">
          <span className="flex flex-col gap-0.5">
            {label ? (
              <span id={`${thumbId}-label`} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
                {label}
              </span>
            ) : null}
            {description ? (
              <span id={`${thumbId}-desc`} className="text-xs text-[var(--dx-muted,#665b54)]">
                {description}
              </span>
            ) : null}
          </span>
          <output
            aria-hidden="true"
            className="whitespace-nowrap font-mono text-xs tabular-nums text-[var(--dx-accent-ink,#bd380f)]"
          >
            {readout}
          </output>
        </div>
      ) : null}
      <Slider.Root
        value={[current]}
        onValueChange={(v) => {
          const next = v[0] ?? current;
          if (value === undefined) setInner(next);
          onValueChange?.(next);
        }}
        onValueCommit={(v) => onValueCommit?.(v[0] ?? current)}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className="relative flex h-[18px] w-full touch-none select-none items-center data-[disabled]:cursor-not-allowed"
        {...props}
      >
        <Slider.Track className="relative h-1 grow overflow-hidden rounded-full bg-[var(--dx-line,#ede4dd)]">
          <Slider.Range className="absolute h-full rounded-full bg-[var(--dx-accent,#ff5722)]" />
        </Slider.Track>
        <Slider.Thumb
          id={thumbId}
          aria-labelledby={label ? `${thumbId}-label` : undefined}
          aria-label={label ? undefined : ariaLabel}
          aria-describedby={description ? `${thumbId}-desc` : undefined}
          aria-valuetext={readout}
          className="block size-4 cursor-grab rounded-full border-2 border-[var(--dx-accent,#ff5722)] bg-[var(--dx-paper,#fff)] shadow-[0_1px_2px_rgba(33,28,25,0.2)] outline-none transition-[box-shadow,transform] hover:scale-[1.08] focus-visible:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] active:cursor-grabbing data-[disabled]:cursor-not-allowed data-[disabled]:hover:scale-100 motion-reduce:transition-none motion-reduce:hover:scale-100"
        />
      </Slider.Root>
    </div>
  );
}
