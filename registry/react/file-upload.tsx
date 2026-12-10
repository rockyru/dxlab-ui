"use client";

import * as React from "react";

export interface DxFileRejection {
  file: File;
  reason: "type" | "size";
}

export interface DxFileUploadProps {
  value?: File[];
  onValueChange?: (files: File[]) => void;
  onReject?: (rejections: DxFileRejection[]) => void;
  label?: string;
  description?: string;
  /** Same syntax as input[accept]: extensions, MIME types, or `image/*`. */
  accept?: string;
  /** Per-file size ceiling in MB. Larger files are rejected, not selected. */
  maxSizeMb?: number;
  multiple?: boolean;
  name?: string;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
}

function matchesAccept(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith(".")) return name.endsWith(rule);
      if (rule.endsWith("/*")) return type.startsWith(rule.slice(0, -1));
      return type === rule;
    });
}

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function DxFileUpload({
  value = [],
  onValueChange,
  onReject,
  label,
  description,
  accept,
  maxSizeMb = 10,
  multiple,
  name,
  disabled,
  className = "",
  "aria-label": ariaLabel,
}: DxFileUploadProps) {
  const id = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [problems, setProblems] = React.useState<string[]>([]);

  const hint = `${accept ? accept.split(",").map((s) => s.trim()).join(", ") : "Any file type"} · up to ${maxSizeMb} MB`;

  const take = (list: FileList | File[] | null | undefined) => {
    if (!list || disabled) return;
    const accepted: File[] = [];
    const rejected: DxFileRejection[] = [];
    for (const file of Array.from(list)) {
      if (!matchesAccept(file, accept)) rejected.push({ file, reason: "type" });
      else if (file.size > maxSizeMb * 1024 * 1024) rejected.push({ file, reason: "size" });
      else accepted.push(file);
    }
    setProblems(
      rejected.map((r) =>
        r.reason === "type" ? `${r.file.name}: file type not accepted` : `${r.file.name}: larger than ${maxSizeMb} MB`,
      ),
    );
    if (rejected.length) onReject?.(rejected);
    if (accepted.length) onValueChange?.(multiple ? [...value, ...accepted] : [accepted[0]!]);
  };

  return (
    <div className={`flex w-full flex-col gap-1.5 ${disabled ? "opacity-55" : ""} ${className}`}>
      {label ? (
        <span id={`${id}-label`} className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">
          {label}
        </span>
      ) : null}
      <label
        data-dragging={dragging ? "" : undefined}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          take(e.dataTransfer.files);
        }}
        className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] relative flex flex-col items-center gap-1 rounded-[var(--dx-radius-md,8px)] border border-dashed px-3.5 py-[18px] text-center transition-[border-color,background-color,box-shadow] focus-within:border-[var(--dx-accent,#ff5722)] focus-within:shadow-[0_0_0_3px_var(--dx-accent-soft,#ffe2d2)] motion-reduce:transition-none ${
          disabled ? "cursor-not-allowed" : "cursor-pointer hover:border-[var(--dx-accent,#ff5722)] hover:bg-[var(--dx-wash,#fff9f5)]"
        } ${
          dragging
            ? "border-[var(--dx-accent,#ff5722)] bg-[var(--dx-wash,#fff9f5)]"
            : "border-[var(--dx-border-strong,#d9ccc3)] bg-[var(--dx-surface-subtle,#faf8f6)]"
        }`}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          className="sr-only"
          accept={accept}
          multiple={multiple}
          name={name}
          disabled={disabled}
          aria-label={label ? undefined : (ariaLabel ?? "Choose files")}
          aria-labelledby={label ? `${id}-label` : undefined}
          aria-describedby={`${id}-hint${description ? ` ${id}-desc` : ""}`}
          onChange={(e) => {
            take(e.target.files);
            e.target.value = "";
          }}
        />
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className="text-[var(--dx-muted,#665b54)]">
          <path d="M10 13V4m0 0L6.5 7.5M10 4l3.5 3.5M4 13v2.5A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5V13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <strong className="text-[13px] font-semibold text-[var(--dx-ink,#211c19)]">Drop files here or click to browse</strong>
        <small id={`${id}-hint`} className="text-[11.5px] text-[var(--dx-muted,#665b54)]">
          {hint}
        </small>
      </label>
      {description ? (
        <span id={`${id}-desc`} className="text-xs text-[var(--dx-muted,#665b54)]">
          {description}
        </span>
      ) : null}
      {value.length ? (
        <ul aria-label="Selected files" className="m-0 flex list-none flex-col gap-1 p-0">
          {value.map((file, i) => (
            <li
              key={`${file.name}-${file.size}-${i}`}
              className="supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex items-center gap-2 rounded-[var(--dx-radius-sm,5px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] py-1.5 pl-2.5 pr-2 text-[12.5px]"
            >
              <span className="min-w-0 flex-1 truncate font-mono text-[var(--dx-ink,#211c19)]">{file.name}</span>
              <span className="text-[11.5px] tabular-nums text-[var(--dx-muted,#665b54)]">{formatSize(file.size)}</span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => {
                  onValueChange?.(value.filter((_, j) => j !== i));
                  inputRef.current?.focus();
                }}
                className="inline-flex size-5 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-[var(--dx-muted,#665b54)] hover:bg-[var(--dx-accent-soft,#ffe2d2)] hover:text-[var(--dx-accent-ink,#bd380f)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--dx-accent,#ff5722)]"
              >
                <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                  <path d="M3 3l6 6M9 3 3 9" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div role="alert" className="flex flex-col">
        {problems.map((p) => (
          <span key={p} className="text-xs text-[var(--dx-danger,#c2271a)]">
            {p}
          </span>
        ))}
      </div>
    </div>
  );
}
