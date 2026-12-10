import { DxMetricCard } from "./metric-card";
import { DxAreaChart } from "./area-chart";

export function DxAnalyticsTemplate() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <DxMetricCard label="Edge Requests" value="1.42M" delta="+22.4%" />
        <DxMetricCard label="Registry Pulls" value="38.9k" delta="+41.0%" />
      </div>
      <DxAreaChart title="Monthly Registry Bandwidth" total="412 GB" />
    </div>
  );
}
