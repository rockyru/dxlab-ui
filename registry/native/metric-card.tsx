import * as React from "react";
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { fonts, radius, useDxColors } from "@/lib/dx-tokens";

export interface DxMetricCardProps {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "flat";
  /** Recent values, drawn as small bars (no SVG dependency). */
  sparkline?: number[];
  style?: StyleProp<ViewStyle>;
}

const TREND_WORD = { up: "up", down: "down", flat: "flat" } as const;

/** One number with its change and a small trend. Read as a single sentence by screen readers. */
export function DxMetricCard({
  label,
  value,
  delta,
  trend = "up",
  sparkline = [22, 31, 29, 46, 52, 68, 89],
  style,
}: DxMetricCardProps) {
  const c = useDxColors();
  const min = Math.min(...sparkline);
  const range = Math.max(...sparkline) - min || 1;
  const barColor = trend === "down" ? c.dangerSolid : c.accent;
  const spoken = [label, value, delta ? `${delta}, ${TREND_WORD[trend]}` : undefined].filter(Boolean).join(", ");

  return (
    <View
      accessible
      accessibilityLabel={spoken}
      style={[styles.card, { backgroundColor: c.paper, borderColor: c.line }, style]}
    >
      <Text style={[styles.label, { color: c.muted }]}>{label}</Text>
      <View style={styles.row}>
        <Text style={[styles.value, { color: c.ink }]} numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </Text>
        {sparkline.length > 0 ? (
          <View style={styles.bars}>
            {sparkline.map((v, i) => (
              <View
                key={i}
                style={[
                  styles.bar,
                  {
                    height: 4 + ((v - min) / range) * 24,
                    backgroundColor: barColor,
                    opacity: 0.35 + (0.65 * (i + 1)) / sparkline.length,
                  },
                ]}
              />
            ))}
          </View>
        ) : null}
      </View>
      {delta ? (
        <View
          style={[
            styles.delta,
            {
              backgroundColor: trend === "down" ? c.dangerBg : trend === "flat" ? c.surfaceSubtle : c.successBg,
            },
          ]}
        >
          <Text
            style={[
              styles.deltaText,
              { color: trend === "down" ? c.danger : trend === "flat" ? c.muted : c.success },
            ]}
          >
            {delta}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 10, padding: 16, borderWidth: 1, borderRadius: radius.lg },
  label: { fontSize: 12, fontWeight: "500" },
  row: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: 16 },
  value: { flexShrink: 1, fontSize: 30, fontWeight: "700", letterSpacing: -0.5, fontVariant: ["tabular-nums"] },
  bars: { flexDirection: "row", alignItems: "flex-end", gap: 3, height: 28 },
  bar: { width: 6, borderRadius: 2 },
  delta: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  deltaText: { fontSize: 12, fontWeight: "600", fontFamily: fonts.mono },
});
