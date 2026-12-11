import { DxAgentTrace } from "./agent-trace";
import { DxAgentComposer } from "./agent-composer";

export function DxAiWorkspaceTemplate() {
  return (
    <div className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] grid grid-cols-1 gap-4 rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] p-4 md:grid-cols-[200px_1fr]">
      <aside className="supports-[corner-shape:squircle]:rounded-[calc(12px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded-xl border border-[var(--dx-line,#EDE4DD)] p-2 font-mono text-xs">
        <div className="supports-[corner-shape:squircle]:rounded-[calc(6px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] rounded bg-[var(--dx-wash,#FFF9F5)] px-2.5 py-1.5 font-semibold text-[var(--dx-accent-ink,#BD380F)]">app/layouts/ui.vue</div>
        <div className="px-2.5 py-1.5">server/routes/r/</div>
      </aside>
      <div className="flex flex-col gap-3">
        <DxAgentTrace steps={[{ label: "Synthesize registry schema", status: "done" }, { label: "Verify Worker build", status: "running" }]} />
        <DxAgentComposer value="Add /r/button.json Shadcn endpoint" onChange={() => {}} />
      </div>
    </div>
  );
}
