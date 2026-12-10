"use client";

import * as React from "react";
import { Avatar } from "radix-ui";

export interface DxAvatarProps
  extends Omit<React.ComponentPropsWithoutRef<typeof Avatar.Root>, "children" | "asChild"> {
  /** Image URL. When missing or failing to load, the fallback initials show. */
  src?: string;
  /** Full name: used for the accessible name and to derive initials. */
  name: string;
  /** Override the derived initials (e.g. "+4" for an overflow counter). */
  initials?: string;
  size?: "sm" | "md" | "lg";
  tone?: "accent" | "ink" | "neutral";
  /** Delay (ms) before the fallback renders, to avoid a flash on fast images. */
  delayMs?: number;
}

function toInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "?";
  const first = words[0]![0] ?? "";
  const last = words.length > 1 ? (words[words.length - 1]![0] ?? "") : (words[0]![1] ?? "");
  return (first + last).toUpperCase();
}

const sizes = {
  sm: "size-6 text-[8.5px]",
  md: "size-[33px] text-[11.5px]",
  lg: "size-12 text-base",
};

const tones = {
  accent: "bg-[var(--dx-accent-soft,#ffe2d2)] text-[var(--dx-accent-ink,#bd380f)]",
  ink: "bg-[var(--dx-ink,#211c19)] text-[var(--dx-paper,#fff)]",
  neutral: "bg-[var(--dx-surface-subtle,#faf8f6)] text-[var(--dx-muted,#665b54)]",
};

export function DxAvatar({
  src,
  name,
  initials,
  size = "md",
  tone = "accent",
  delayMs = 0,
  className = "",
  ...props
}: DxAvatarProps) {
  return (
    <Avatar.Root
      role="img"
      aria-label={name}
      title={name}
      className={`relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border-2 border-[var(--dx-paper,#fff)] font-bold leading-none ${sizes[size]} ${tones[tone]} ${className}`}
      {...props}
    >
      {src ? <Avatar.Image src={src} alt="" className="size-full object-cover" /> : null}
      <Avatar.Fallback
        delayMs={delayMs}
        aria-hidden="true"
        className="inline-flex size-full items-center justify-center"
      >
        {initials ?? toInitials(name)}
      </Avatar.Fallback>
    </Avatar.Root>
  );
}

/** Overlaps avatars as a stack. */
export function DxAvatarGroup({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`inline-flex items-center [&>*+*]:-ml-2 ${className}`} {...props} />;
}
