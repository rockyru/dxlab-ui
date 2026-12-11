import * as React from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { fonts, useDxColors, type DxColors } from "@/lib/dx-tokens";

export type DxBadgeTone = "neutral" | "accent" | "ink" | "success" | "warning" | "danger";

export interface DxBadgeProps {
  tone?: DxBadgeTone;
  /** Leading status dot (decorative, hidden from screen readers). */
  dot?: boolean;
  /** Pulse the dot. Needs `dot`; off under Reduce Motion. */
  pulse?: boolean;
  mono?: boolean;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

function look(c: DxColors, tone: DxBadgeTone) {
  switch (tone) {
    case "neutral":
      return { bg: c.surfaceSubtle, border: c.line, fg: c.ink, dot: c.muted };
    case "accent":
      return { bg: c.accentSoft, border: c.accentSoft, fg: c.accentInk, dot: c.accent };
    case "ink":
      return { bg: c.ink, border: c.ink, fg: c.paper, dot: c.paper };
    case "success":
      return { bg: c.successBg, border: c.successBorder, fg: c.success, dot: c.successSolid };
    case "warning":
      return { bg: c.warningBg, border: c.warningBorder, fg: c.warning, dot: c.warningSolid };
    case "danger":
      return { bg: c.dangerBg, border: c.dangerBorder, fg: c.danger, dot: c.dangerSolid };
  }
}

function usePulse(on: boolean) {
  const v = React.useRef(new Animated.Value(1)).current;
  React.useEffect(() => {
    if (!on) return;
    let cancelled = false;
    let loop: Animated.CompositeAnimation | undefined;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled || reduce) return;
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(v, { toValue: 0.35, duration: 700, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
          Animated.timing(v, { toValue: 1, duration: 700, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        ]),
      );
      loop.start();
    });
    return () => {
      cancelled = true;
      loop?.stop();
      v.setValue(1);
    };
  }, [on, v]);
  return v;
}

/** Short status label. Not pressable; put it in a card's actions or beside a title. */
export function DxBadge({ tone = "neutral", dot = false, pulse = false, mono = false, children, style }: DxBadgeProps) {
  const c = useDxColors();
  const v = look(c, tone);
  const opacity = usePulse(dot && pulse);

  return (
    <View style={[styles.badge, { backgroundColor: v.bg, borderColor: v.border }, style]}>
      {dot && (
        <Animated.View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={[styles.dot, { backgroundColor: v.dot, opacity }]}
        />
      )}
      {typeof children === "string" || typeof children === "number" ? (
        <Text style={[styles.label, { color: v.fg }, mono && { fontFamily: fonts.mono }]} numberOfLines={1}>
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderRadius: 999,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  label: { fontSize: 12, fontWeight: "600" },
});
