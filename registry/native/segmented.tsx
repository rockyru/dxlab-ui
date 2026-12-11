import * as React from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";
import { fonts, radius, useDxColors } from "@/lib/dx-tokens";

export interface DxSegmentOption {
  value: string;
  label: string;
  count?: string | number;
  disabled?: boolean;
}

export interface DxSegmentedProps {
  items: (string | DxSegmentOption)[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Stretch to the full width; segments share it equally. */
  block?: boolean;
  size?: "sm" | "md";
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

const toOption = (item: string | DxSegmentOption): DxSegmentOption =>
  typeof item === "string" ? { value: item, label: item } : item;

/** Segmented control: pick one of a few views, like tabs on a phone. */
export function DxSegmented({
  items,
  value,
  defaultValue,
  onValueChange,
  block = false,
  size = "md",
  accessibilityLabel,
  style,
}: DxSegmentedProps) {
  const c = useDxColors();
  const options = items.map(toOption);
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value);
  const current = value ?? inner;
  const height = size === "sm" ? 32 : 40;

  const select = (next: string) => {
    if (next === current) return;
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.group,
        { backgroundColor: c.recess, borderColor: c.line, alignSelf: block ? "stretch" : "flex-start" },
        style,
      ]}
    >
      {options.map((o) => {
        const selected = o.value === current;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="tab"
            accessibilityState={{ selected, disabled: !!o.disabled }}
            accessibilityLabel={o.count !== undefined ? `${o.label}, ${o.count}` : o.label}
            disabled={o.disabled}
            onPress={() => select(o.value)}
            hitSlop={{ top: (44 - height) / 2, bottom: (44 - height) / 2 }}
            style={({ pressed }) => [
              styles.segment,
              { minHeight: height - 6, paddingHorizontal: size === "sm" ? 10 : 14 },
              block && styles.grow,
              selected && [styles.selected, { backgroundColor: c.paper }],
              pressed && !selected && { backgroundColor: c.surfaceSubtle },
              o.disabled && { opacity: 0.45 },
            ]}
          >
            <Text
              numberOfLines={1}
              style={[styles.label, { color: selected ? c.ink : c.muted, fontSize: size === "sm" ? 13 : 14 }]}
            >
              {o.label}
            </Text>
            {o.count !== undefined ? (
              <Text style={[styles.count, { color: selected ? c.accentInk : c.muted }]}>{o.count}</Text>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { flexDirection: "row", padding: 3, gap: 2, borderWidth: 1, borderRadius: radius.md },
  segment: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: radius.sm,
  },
  grow: { flex: 1 },
  selected: {
    shadowColor: "#211c19",
    shadowOpacity: 0.12,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  label: { fontWeight: "600" },
  count: { fontSize: 12, fontFamily: fonts.mono },
});
