import * as React from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { radius, useDxColors } from "@/lib/dx-tokens";

export interface DxCardProps {
  kicker?: string;
  title?: string;
  description?: string;
  /** Shown beside the title, e.g. a badge or an icon button. */
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  surface?: "paper" | "wash" | "elevated";
  /** Makes the whole card pressable. */
  onPress?: () => void;
  accessibilityLabel?: string;
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function DxCard({
  kicker,
  title,
  description,
  actions,
  footer,
  surface = "paper",
  onPress,
  accessibilityLabel,
  children,
  style,
}: DxCardProps) {
  const c = useDxColors();
  const frame = [
    styles.card,
    { backgroundColor: surface === "wash" ? c.wash : c.paper, borderColor: c.line },
    surface === "elevated" && styles.elevated,
    style,
  ];
  const body = (
    <>
      {kicker || title || actions ? (
        <View style={styles.header}>
          <View style={styles.titles}>
            {kicker ? <Text style={[styles.kicker, { color: c.accentInk }]}>{kicker.toUpperCase()}</Text> : null}
            {title ? (
              <Text accessibilityRole="header" style={[styles.title, { color: c.ink }]}>
                {title}
              </Text>
            ) : null}
          </View>
          {actions}
        </View>
      ) : null}
      {description ? <Text style={[styles.description, { color: c.muted }]}>{description}</Text> : null}
      {children}
      {footer ? <View style={[styles.footer, { borderTopColor: c.line }]}>{footer}</View> : null}
    </>
  );

  if (!onPress) return <View style={frame}>{body}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      onPress={onPress}
      style={({ pressed }) => [...frame, pressed && { backgroundColor: c.surfaceSubtle }]}
    >
      {body}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: radius.lg, padding: 16, gap: 10 },
  elevated: {
    shadowColor: "#211c19",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  header: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 12 },
  titles: { flex: 1, gap: 4 },
  kicker: { fontSize: 11, fontWeight: "700", letterSpacing: 0.8 },
  title: { fontSize: 17, fontWeight: "600" },
  description: { fontSize: 14, lineHeight: 20 },
  footer: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 12, marginTop: 2 },
});
