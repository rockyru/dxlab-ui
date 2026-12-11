import * as React from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { fonts, useDxColors } from "@/lib/dx-tokens";

export interface DxProgressProps {
  /** Current value. Omit or pass null for the indeterminate state. */
  value?: number | null;
  max?: number;
  /** Visible label; also the accessible name. */
  label?: string;
  tone?: "accent" | "ink" | "success";
  showValue?: boolean;
  style?: StyleProp<ViewStyle>;
}

/** Progress bar. Indeterminate slides a short bar along the track; under Reduce Motion it holds still. */
export function DxProgress({ value = null, max = 100, label, tone = "accent", showValue = false, style }: DxProgressProps) {
  const c = useDxColors();
  const fill = tone === "ink" ? c.ink : tone === "success" ? c.successSolid : c.accentFill;
  const determinate = typeof value === "number" && Number.isFinite(value);
  const safeMax = max > 0 ? max : 100;
  const pct = determinate ? Math.min(100, Math.max(0, (value / safeMax) * 100)) : 0;

  const [width, setWidth] = React.useState(0);
  // 0.5 parks the bar mid-track: shown before motion starts, and kept under Reduce Motion.
  const slide = React.useRef(new Animated.Value(0.5)).current;
  React.useEffect(() => {
    if (determinate || !width) return;
    let cancelled = false;
    let loop: Animated.CompositeAnimation | undefined;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled || reduce) return;
      slide.setValue(0);
      loop = Animated.loop(
        Animated.timing(slide, { toValue: 1, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      );
      loop.start();
    });
    return () => {
      cancelled = true;
      loop?.stop();
      slide.setValue(0.5);
    };
  }, [determinate, width, slide]);

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);
  const barWidth = width * 0.35;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityState={{ busy: !determinate }}
      accessibilityValue={determinate ? { min: 0, max: safeMax, now: value } : undefined}
      style={[styles.wrap, style]}
    >
      {label || (showValue && determinate) ? (
        <View style={styles.head}>
          {label ? <Text style={[styles.label, { color: c.ink }]}>{label}</Text> : <View />}
          {showValue && determinate ? (
            <Text style={[styles.value, { color: c.muted }]}>{Math.round(pct)}%</Text>
          ) : null}
        </View>
      ) : null}
      <View onLayout={onLayout} style={[styles.track, { backgroundColor: c.recess }]}>
        {determinate ? (
          <View style={[styles.fill, { width: `${pct}%`, backgroundColor: fill }]} />
        ) : (
          <Animated.View
            style={[
              styles.fill,
              {
                width: barWidth || "35%",
                backgroundColor: fill,
                transform: [{ translateX: slide.interpolate({ inputRange: [0, 1], outputRange: [-barWidth, width] }) }],
              },
            ]}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6, alignSelf: "stretch" },
  head: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  label: { fontSize: 13, fontWeight: "500" },
  value: { fontSize: 12, fontFamily: fonts.mono },
  track: { height: 8, borderRadius: 999, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 999 },
});
