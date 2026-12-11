import * as React from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { ease, useDxColors } from "@/lib/dx-tokens";

export interface DxSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Visible label; the whole row toggles. Also the accessible name. */
  label?: string;
  description?: string;
  size?: "sm" | "md";
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

const TRACK = { sm: { w: 36, h: 22, thumb: 16 }, md: { w: 48, h: 28, thumb: 22 } } as const;

/** On/off switch. With a label the whole row is one 44pt+ target, as in iOS Settings. */
export function DxSwitch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  label,
  description,
  size = "md",
  accessibilityLabel,
  style,
}: DxSwitchProps) {
  const c = useDxColors();
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  const t = TRACK[size];
  const travel = t.w - t.thumb - 6;

  const x = React.useRef(new Animated.Value(on ? 1 : 0)).current;
  React.useEffect(() => {
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (cancelled) return;
      Animated.timing(x, {
        toValue: on ? 1 : 0,
        duration: reduce ? 0 : 180,
        easing: Easing.bezier(...ease),
        useNativeDriver: true,
      }).start();
    });
    return () => {
      cancelled = true;
    };
  }, [on, x]);

  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInner(!on);
    onCheckedChange?.(!on);
  };

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={description}
      accessibilityState={{ checked: on, disabled }}
      disabled={disabled}
      onPress={toggle}
      hitSlop={label ? undefined : Math.max(0, (44 - t.h) / 2)}
      style={[styles.row, label ? styles.labelled : null, { opacity: disabled ? 0.5 : 1 }, style]}
    >
      {label ? (
        <View style={styles.text}>
          <Text style={[styles.label, { color: c.ink }]}>{label}</Text>
          {description ? <Text style={[styles.description, { color: c.muted }]}>{description}</Text> : null}
        </View>
      ) : null}
      <View
        style={[
          styles.track,
          {
            width: t.w,
            height: t.h,
            backgroundColor: on ? c.accentFill : c.line,
            borderColor: on ? c.accentFill : c.borderInput,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            {
              width: t.thumb,
              height: t.thumb,
              borderRadius: t.thumb / 2,
              backgroundColor: on ? c.onAccent : c.paper,
              transform: [{ translateX: x.interpolate({ inputRange: [0, 1], outputRange: [0, travel] }) }],
            },
          ]}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, alignSelf: "flex-start" },
  labelled: { alignSelf: "stretch", minHeight: 44, paddingVertical: 6 },
  text: { flex: 1, gap: 2 },
  label: { fontSize: 15, fontWeight: "500" },
  description: { fontSize: 13, lineHeight: 18 },
  track: { borderRadius: 999, borderWidth: 1, padding: 2, justifyContent: "center" },
  thumb: {
    shadowColor: "#211c19",
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
});
