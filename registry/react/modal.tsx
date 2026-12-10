"use client";

import * as React from "react";
import {
  DxDialog,
  DxDialogBody,
  DxDialogContent,
  DxDialogDescription,
  DxDialogFooter,
  DxDialogHeader,
  DxDialogTitle,
  DxDialogTrigger,
} from "./dialog";

export interface DxModalProps {
  title: string;
  description?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog (rendered with `asChild`, so pass a single button). */
  trigger?: React.ReactElement;
  /** Footer actions. Pass a function to receive `close`. */
  footer?: React.ReactNode | ((close: () => void) => React.ReactNode);
  /** Close when the backdrop is clicked or Escape is pressed. */
  dismissible?: boolean;
  closeLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Ready-made dialog: title, body and footer from props. For any other layout,
 * compose the parts from `./dialog` (DxDialog, DxDialogContent, DxDialogHeader…).
 */
export function DxModal({
  title,
  description,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  trigger,
  footer,
  dismissible = true,
  closeLabel = "Close dialog",
  className = "",
  children,
}: DxModalProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setUncontrolled(next);
      onOpenChange?.(next);
    },
    [openProp, onOpenChange],
  );
  const close = React.useCallback(() => setOpen(false), [setOpen]);
  const footerContent = typeof footer === "function" ? footer(close) : footer;

  return (
    <DxDialog open={open} onOpenChange={setOpen}>
      {trigger ? <DxDialogTrigger asChild>{trigger}</DxDialogTrigger> : null}
      <DxDialogContent
        {...(description ? {} : { "aria-describedby": undefined })}
        dismissible={dismissible}
        closeLabel={closeLabel}
        className={className}
      >
        <DxDialogHeader>
          <DxDialogTitle>{title}</DxDialogTitle>
          {description ? <DxDialogDescription>{description}</DxDialogDescription> : null}
        </DxDialogHeader>
        <DxDialogBody>{children}</DxDialogBody>
        {footerContent ? <DxDialogFooter>{footerContent}</DxDialogFooter> : null}
      </DxDialogContent>
    </DxDialog>
  );
}
