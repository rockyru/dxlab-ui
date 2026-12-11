import { DxInput } from "./input";
import { DxSwitch } from "./switch";

export function DxOrgSettingsTemplate() {
  return (
    <div className="supports-[corner-shape:squircle]:rounded-[calc(16px*1.75)] supports-[corner-shape:squircle]:[corner-shape:squircle] flex flex-col gap-4 rounded-2xl border border-[var(--dx-line,#EDE4DD)] bg-[var(--dx-paper,#fff)] p-5">
      <DxInput label="Custom Registry Domain" prefix="https://" defaultValue="ui.dxlab.cloud" mono />
      <DxSwitch checked={true} onChange={() => {}} label="Require signed commits on registry publish" />
    </div>
  );
}
