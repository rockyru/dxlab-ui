"use client";

import * as React from "react";
import { DxIconButton } from "./icon-button";

export interface DxCarouselProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Each child becomes one slide. */
  children?: React.ReactNode;
  /** Accessible name of the carousel region. Defaults to "Carousel". */
  ariaLabel?: string;
  /** Slides visible at once (1 to 4). Defaults to 1. */
  slidesPerView?: 1 | 2 | 3 | 4;
  /** Gap between slides in px. Defaults to 12. */
  gap?: number;
  /** Show dot indicators between the previous and next buttons. */
  showDots?: boolean;
  orientation?: "horizontal" | "vertical";
  /** Index of the first visible slide. Changing it scrolls there; pair with onIndexChange. */
  index?: number;
  /** Slide to start on when `index` is not set. */
  defaultIndex?: number;
  /** Called with the index of the first visible slide when it changes. */
  onIndexChange?: (index: number) => void;
}

export function DxCarousel({
  children,
  ariaLabel = "Carousel",
  slidesPerView = 1,
  gap = 12,
  showDots = false,
  orientation = "horizontal",
  index: indexProp,
  defaultIndex = 0,
  onIndexChange,
  className = "",
  style,
  onKeyDown,
  ...props
}: DxCarouselProps) {
  const slides = React.Children.toArray(children);
  const total = slides.length;
  const horizontal = orientation === "horizontal";
  const maxIndex = Math.max(0, total - slidesPerView);
  const track = React.useRef<HTMLDivElement>(null);
  const [index, setIndex] = React.useState(() => indexProp ?? defaultIndex);
  const [atStart, setAtStart] = React.useState(true);
  const [atEnd, setAtEnd] = React.useState(true);
  const raf = React.useRef(0);
  const onIndexChangeRef = React.useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;
  const lastIndex = React.useRef(indexProp ?? defaultIndex);

  const slideStart = React.useCallback(
    (i: number) => {
      const el = track.current;
      const slide = el?.children[i] as HTMLElement | undefined;
      const first = el?.children[0] as HTMLElement | undefined;
      if (!el || !slide || !first) return 0;
      const a = slide.getBoundingClientRect();
      const b = first.getBoundingClientRect();
      return horizontal ? a.left - b.left : a.top - b.top;
    },
    [horizontal],
  );

  const measure = React.useCallback(() => {
    const el = track.current;
    if (!el) return;
    const pos = horizontal ? el.scrollLeft : el.scrollTop;
    const size = horizontal ? el.clientWidth : el.clientHeight;
    const full = horizontal ? el.scrollWidth : el.scrollHeight;
    const end = pos + size >= full - 1;
    setAtStart(pos <= 1);
    setAtEnd(end);
    const step = el.children.length > 1 ? slideStart(1) : 0;
    let next = step > 0 ? Math.round(pos / step) : 0;
    if (end) next = maxIndex;
    next = Math.min(Math.max(next, 0), maxIndex);
    setIndex(next);
    if (next !== lastIndex.current) {
      lastIndex.current = next;
      onIndexChangeRef.current?.(next);
    }
  }, [horizontal, maxIndex, slideStart]);

  // Jump to the starting slide before the first measure, so it isn't read back as 0.
  React.useLayoutEffect(() => {
    const start = lastIndex.current;
    if (start > 0) track.current?.scrollTo({ [horizontal ? "left" : "top"]: slideStart(start) });
  }, []);

  React.useEffect(() => {
    measure();
    const el = track.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [measure, total]);

  const scrollToIndex = (i: number) => {
    const el = track.current;
    if (!el) return;
    const target = Math.min(Math.max(i, 0), maxIndex);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ [horizontal ? "left" : "top"]: slideStart(target), behavior: reduced ? "auto" : "smooth" });
  };

  // A new `index` from the parent scrolls there; values that came from scrolling are skipped.
  React.useEffect(() => {
    if (indexProp === undefined || indexProp === lastIndex.current) return;
    scrollToIndex(indexProp);
  }, [indexProp]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable='true']")) return;
    const prev = horizontal ? "ArrowLeft" : "ArrowUp";
    const next = horizontal ? "ArrowRight" : "ArrowDown";
    if (e.key === prev) {
      e.preventDefault();
      scrollToIndex(index - 1);
    } else if (e.key === next) {
      e.preventDefault();
      scrollToIndex(index + 1);
    }
  };

  const chevronRotate = horizontal ? "" : "rotate-90";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex w-full flex-col gap-2.5 rounded-[var(--dx-radius-md,8px)] ${className}`}
      style={style}
      {...props}
    >
      <div
        ref={track}
        onScroll={() => {
          cancelAnimationFrame(raf.current);
          raf.current = requestAnimationFrame(measure);
        }}
        tabIndex={0}
        style={{ gap }}
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex overscroll-contain rounded-[var(--dx-radius-md,8px)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--dx-accent,#ff5722)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          horizontal
            ? "snap-x snap-mandatory overflow-x-auto overflow-y-hidden"
            : "h-64 snap-y snap-mandatory flex-col overflow-y-auto overflow-x-hidden"
        }`}
      >
        {slides.map((child, i) => (
          <div
            key={(React.isValidElement(child) && child.key) || i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${total}`}
            data-active={i >= index && i < index + slidesPerView ? "" : undefined}
            style={{ flexBasis: `calc((100% - ${gap}px * ${slidesPerView - 1}) / ${slidesPerView})` }}
            className="min-h-0 min-w-0 shrink-0 grow-0 snap-start"
          >
            {child}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-3">
        <DxIconButton size="sm" aria-label="Previous slide" disabled={atStart} onClick={() => scrollToIndex(index - 1)}>
          <svg viewBox="0 0 12 12" width="14" height="14" aria-hidden="true" className={chevronRotate}>
            <path d="M7.5 2.5 4 6l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </DxIconButton>
        {showDots && maxIndex > 0 ? (
          <div className="flex items-center gap-1">
            {Array.from({ length: maxIndex + 1 }, (_, d) => (
              <button
                key={d}
                type="button"
                aria-label={`Go to slide ${d + 1}`}
                aria-current={d === index ? "true" : undefined}
                onClick={() => scrollToIndex(d)}
                className={`group relative size-5 cursor-pointer rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--dx-accent,#ff5722)]`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute rounded-full transition-[background-color,inset] motion-reduce:transition-none ${
                    d === index
                      ? "inset-[5px] bg-[var(--dx-accent,#ff5722)]"
                      : "inset-1.5 bg-[var(--dx-border-strong,#d9ccc3)] group-hover:bg-[var(--dx-muted,#665b54)]"
                  }`}
                />
              </button>
            ))}
          </div>
        ) : null}
        <DxIconButton size="sm" aria-label="Next slide" disabled={atEnd} onClick={() => scrollToIndex(index + 1)}>
          <svg viewBox="0 0 12 12" width="14" height="14" aria-hidden="true" className={chevronRotate}>
            <path d="M4.5 2.5 8 6 4.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </DxIconButton>
      </div>
    </div>
  );
}
