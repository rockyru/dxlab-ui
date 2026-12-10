"use client";

import * as React from "react";

export interface DxTreeNode {
  id: string;
  label: string;
  badge?: string;
  children?: DxTreeNode[];
}

export interface DxTreeViewProps {
  nodes: DxTreeNode[];
  /** Selected node id. */
  value?: string;
  onValueChange?: (id: string) => void;
  /** Ids of expanded folders. */
  expanded: string[];
  onExpandedChange: (ids: string[]) => void;
  className?: string;
  "aria-label"?: string;
}

interface Row {
  node: DxTreeNode;
  level: number;
  parentId: string | null;
  posInSet: number;
  setSize: number;
  expandable: boolean;
}

export function DxTreeView({
  nodes,
  value,
  onValueChange,
  expanded,
  onExpandedChange,
  className = "",
  "aria-label": ariaLabel = "Tree",
}: DxTreeViewProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [focusId, setFocusId] = React.useState<string | null>(null);

  const rows = React.useMemo(() => {
    const out: Row[] = [];
    const walk = (list: DxTreeNode[], level: number, parentId: string | null) => {
      list.forEach((node, i) => {
        const expandable = !!node.children?.length;
        out.push({ node, level, parentId, posInSet: i + 1, setSize: list.length, expandable });
        if (expandable && expanded.includes(node.id)) walk(node.children!, level + 1, node.id);
      });
    };
    walk(nodes, 1, null);
    return out;
  }, [nodes, expanded]);

  // Roving tabindex: the focused row, else the selected row, else the first.
  const ids = rows.map((r) => r.node.id);
  const tabId = focusId && ids.includes(focusId) ? focusId : value && ids.includes(value) ? value : ids[0];

  const setOpen = (id: string, open: boolean) => {
    const has = expanded.includes(id);
    if (open && !has) onExpandedChange([...expanded, id]);
    if (!open && has) onExpandedChange(expanded.filter((x) => x !== id));
  };

  const focusRow = (id: string) => {
    setFocusId(id);
    requestAnimationFrame(() => {
      rootRef.current?.querySelector<HTMLElement>(`[data-node-id="${CSS.escape(id)}"]`)?.focus();
    });
  };

  const activate = (row: Row) => {
    onValueChange?.(row.node.id);
    if (row.expandable) setOpen(row.node.id, !expanded.includes(row.node.id));
  };

  const onKeyDown = (e: React.KeyboardEvent, row: Row, index: number) => {
    const isOpen = expanded.includes(row.node.id);
    switch (e.key) {
      case "ArrowDown":
        if (rows[index + 1]) focusRow(rows[index + 1]!.node.id);
        break;
      case "ArrowUp":
        if (rows[index - 1]) focusRow(rows[index - 1]!.node.id);
        break;
      case "Home":
        focusRow(rows[0]!.node.id);
        break;
      case "End":
        focusRow(rows[rows.length - 1]!.node.id);
        break;
      case "ArrowRight":
        if (row.expandable && !isOpen) setOpen(row.node.id, true);
        else if (row.expandable && rows[index + 1]) focusRow(rows[index + 1]!.node.id);
        break;
      case "ArrowLeft":
        if (row.expandable && isOpen) setOpen(row.node.id, false);
        else if (row.parentId) focusRow(row.parentId);
        break;
      case "Enter":
      case " ":
        activate(row);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  return (
    <div
      ref={rootRef}
      role="tree"
      aria-label={ariaLabel}
      className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-md,8px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex w-full flex-col gap-px rounded-[var(--dx-radius-md,8px)] border border-[var(--dx-line,#ede4dd)] bg-[var(--dx-paper,#fff)] p-1 font-mono text-xs ${className}`}
    >
      {rows.map((row, i) => {
        const open = expanded.includes(row.node.id);
        const selected = value === row.node.id;
        return (
          <div
            key={row.node.id}
            role="treeitem"
            data-node-id={row.node.id}
            aria-level={row.level}
            aria-setsize={row.setSize}
            aria-posinset={row.posInSet}
            aria-expanded={row.expandable ? open : undefined}
            aria-selected={selected}
            tabIndex={tabId === row.node.id ? 0 : -1}
            style={{ paddingLeft: 8 + (row.level - 1) * 16 }}
            onClick={() => activate(row)}
            onFocus={() => setFocusId(row.node.id)}
            onKeyDown={(e) => onKeyDown(e, row, i)}
            className={`supports-[corner-shape:squircle]:rounded-[calc(var(--dx-radius-sm,5px)*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex cursor-pointer select-none items-center gap-1.5 rounded-[var(--dx-radius-sm,5px)] py-[5px] pr-2 outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--dx-accent,#ff5722)] ${
              selected
                ? "bg-[var(--dx-accent-soft,#ffe2d2)] font-semibold text-[var(--dx-accent-ink,#bd380f)]"
                : "text-[var(--dx-ink,#211c19)] hover:bg-[var(--dx-wash,#fff9f5)]"
            }`}
          >
            <svg
              viewBox="0 0 12 12"
              width="10"
              height="10"
              aria-hidden="true"
              className={`shrink-0 text-[var(--dx-muted,#665b54)] transition-transform motion-reduce:transition-none ${
                open ? "rotate-90" : ""
              } ${row.expandable ? "" : "invisible"}`}
            >
              <path d="M4.5 3 7.5 6l-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="min-w-0 flex-1 truncate">{row.node.label}</span>
            {row.node.badge ? <span className="text-[10.5px] text-[var(--dx-muted,#665b54)]">{row.node.badge}</span> : null}
          </div>
        );
      })}
    </div>
  );
}
