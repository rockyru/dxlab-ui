import * as React from "react";
import { DxCard } from "./card";

export interface DxNotification {
  id: string;
  title: string;
  time: string;
  unread: boolean;
}

// A stable empty list, so the sync effect below does not run on every render.
const EMPTY: DxNotification[] = [];

export function DxNotificationCenter({
  items = EMPTY,
  title = "Notifications",
  onMarkAllRead,
}: {
  items?: DxNotification[];
  title?: string;
  onMarkAllRead?: () => void;
}) {
  const [list, setList] = React.useState(items);
  React.useEffect(() => setList(items), [items]);
  const anyUnread = list.some((n) => n.unread);

  return (
    <DxCard
      title={title}
      actions={
        <button
          type="button"
          disabled={!anyUnread}
          onClick={() => {
            setList(list.map((i) => ({ ...i, unread: false })));
            onMarkAllRead?.();
          }}
          className="cursor-pointer border-0 bg-transparent p-0 text-xs font-semibold text-[var(--dx-accent-ink,#BD380F)] disabled:cursor-default disabled:text-[var(--dx-muted,#665B54)]"
        >
          Mark all read
        </button>
      }
    >
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
        {list.map((n) => (
          <li key={n.id} className="flex justify-between gap-2.5 text-[12.5px] text-[var(--dx-ink,#211C19)]">
            <span>
              {n.unread && (
                <>
                  <span aria-hidden="true" className="mr-[7px] inline-block size-[7px] rounded-full bg-[var(--dx-accent,#FF5722)] align-[1px]" />
                  <span className="sr-only">Unread: </span>
                </>
              )}
              {n.title}
            </span>
            <small className="whitespace-nowrap font-mono text-[11px] text-[var(--dx-muted,#665B54)]">{n.time}</small>
          </li>
        ))}
      </ul>
    </DxCard>
  );
}
