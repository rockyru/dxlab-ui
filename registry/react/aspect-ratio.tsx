import * as React from "react";
import { AspectRatio } from "radix-ui";

export interface DxAspectRatioProps extends React.ComponentPropsWithoutRef<typeof AspectRatio.Root> {
  /** Width divided by height, e.g. 16 / 9 or 1. */
  ratio?: number;
}

export function DxAspectRatio({ ratio = 16 / 9, className = "", children, ...props }: DxAspectRatioProps) {
  return (
    <div className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] w-full overflow-hidden rounded-[var(--dx-radius-md,8px)] bg-[var(--dx-recess,#f5efe9)]">
      <AspectRatio.Root
        {...props}
        ratio={ratio}
        className={`[&_:where(img,video,iframe,canvas,svg)]:block [&_:where(img,video,iframe,canvas,svg)]:size-full [&_:where(img,video,iframe,canvas,svg)]:border-0 [&_:where(img,video)]:object-cover ${className}`}
      >
        {children}
      </AspectRatio.Root>
    </div>
  );
}
