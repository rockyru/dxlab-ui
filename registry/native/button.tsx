import * as React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useDxColors, radius, type DxColors } from "@/lib/dx-tokens";

export type DxButtonVariant = "primary" | "dark" | "secondary" | "outline" | "ghost" | "danger";
export type DxButtonSize = "sm" | "md" | "lg";

export interface DxButtonProps extends Omit<PressableProps, "children" | "style"> {
  variant?: DxButtonVariant;
  size?: DxButtonSize;
  loading?: boolean;
  /** Stretch to the full width of the container. */
  block?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

const HEIGHT: Record<DxButtonSize, number> = { sm: 36, md: 44, lg: 52 };
const FONT: Record<DxButtonSize, number> = { sm: 13.5, md: 15, lg: 16 };
const PAD_X: Record<DxButtonSize, number> = { sm: 12, md: 16, lg: 20 };

function look(c: DxColors, variant: DxButtonVariant) {
  switch (variant) {
    case "primary":
      return { bg: c.accentFill, border: c.accentFill, fg: c.onAccent };
    case "dark":
      return { bg: c.charcoal, border: c.charcoalEdge, fg: c.inverseInk };
    case "secondary":
      return { bg: c.paper, border: c.borderStrong, fg: c.ink };
    case "outline":
      return { bg: "transparent", border: c.ink, fg: c.ink };
    case "ghost":
      return { bg: "transparent", border: "transparent", fg: c.muted };
    case "danger":
      return { bg: c.dangerBg, border: c.dangerBorder, fg: c.danger };
  }
}

/** Tactile button. Small buttons keep a 44pt touch target through hitSlop. */
export function DxButton({
  variant = "primary",
  size = "md",
  loading = false,
  block = false,
  leading,
  trailing,
  disabled,
  children,
  style,
  accessibilityState,
  ...rest
}: DxButtonProps) {
  const c = useDxColors();
  const v = look(c, variant);
  const inactive = !!disabled || loading;
  const slop = Math.max(0, (44 - HEIGHT[size]) / 2);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ ...accessibilityState, disabled: inactive, busy: loading }}
      disabled={inactive}
      hitSlop={slop || undefined}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight: HEIGHT[size],
          paddingHorizontal: PAD_X[size],
          backgroundColor: v.bg,
          borderColor: v.border,
          borderWidth: variant === "outline" ? 1.5 : 1,
          alignSelf: block ? "stretch" : "flex-start",
          opacity: disabled ? 0.5 : 1,
          transform: [{ translateY: pressed && !inactive ? 1 : 0 }],
        },
        pressed && !inactive && (variant === "ghost" || variant === "outline") && { backgroundColor: c.recess },
        variant !== "ghost" && variant !== "outline" && styles.raised,
        style,
      ]}
      {...rest}
    >
      {loading ? <ActivityIndicator size="small" color={v.fg} /> : leading}
      {typeof children === "string" || typeof children === "number" ? (
        <Text style={[styles.label, { color: v.fg, fontSize: FONT[size] }]} numberOfLines={1}>
          {children}
        </Text>
      ) : (
        <View style={styles.row}>{children}</View>
      )}
      {!loading && trailing}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: radius.md,
  },
  raised: {
    shadowColor: "#211c19",
    shadowOpacity: 0.14,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  label: { fontWeight: "600" },
  row: { flexDirection: "row", alignItems: "center", gap: 6 },
});
