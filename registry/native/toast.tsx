import * as React from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  PanResponder,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ease, radius, useDxColors } from "@/lib/dx-tokens";

export type DxToastVariant = "default" | "success" | "warning" | "danger";

export interface DxToastProps {
  title: string;
  description?: string;
  variant?: DxToastVariant;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  actionLabel?: string;
  /** What the action does, for screen readers, when the label alone does not say. */
  actionAltText?: string;
  onAction?: () => void;
  /** Milliseconds before it closes itself. 0 keeps it open. */
  duration?: number;
  closeLabel?: string;
  /** Edge of the screen it slides in from. */
  position?: "top" | "bottom";
}

/** A short notice on the inverse surface. Swipe it sideways to dismiss. Place it last in your screen's root view. */
export function DxToast({
  title,
  description,
  variant = "default",
  open,
  defaultOpen = false,
  onOpenChange,
  actionLabel,
  actionAltText,
  onAction,
  duration = 5000,
  closeLabel = "Dismiss",
  position = "bottom",
}: DxToastProps) {
  const c = useDxColors();
  const insets = useSafeAreaInsets();
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );
  const [mounted, setMounted] = React.useState(isOpen);
  const show = React.useRef(new Animated.Value(0)).current;
  const dx = React.useRef(new Animated.Value(0)).current;
  const dot = { default: c.accent, success: c.successSolid, warning: c.warningSolid, danger: c.dangerSolid }[variant];

  // Timers and gestures call the latest setOpen, not the one from when they started.
  const live = React.useRef({ isOpen, setOpen });
  live.current = { isOpen, setOpen };

  React.useEffect(() => {
    if (isOpen) {
      setMounted(true);
      dx.setValue(0);
      Animated.timing(show, { toValue: 1, duration: 260, easing: Easing.bezier(...ease), useNativeDriver: true }).start();
      return undefined;
    }
    // Unmount only if the fade finishes: reopening mid-way interrupts it.
    Animated.timing(show, { toValue: 0, duration: 180, useNativeDriver: true }).start(
      ({ finished }) => finished && setMounted(false),
    );
    return undefined;
  }, [isOpen, dx, show]);

  // New text restarts the timer and is announced again.
  React.useEffect(() => {
    if (!isOpen) return undefined;
    if (Platform.OS === "ios") AccessibilityInfo.announceForAccessibility([title, description].filter(Boolean).join(". "));
    if (duration <= 0) return undefined;
    const t = setTimeout(() => live.current.setOpen(false), duration);
    return () => clearTimeout(t);
  }, [isOpen, duration, title, description]);

  const pan = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 8 && Math.abs(g.dx) > Math.abs(g.dy),
        onPanResponderMove: (_, g) => dx.setValue(g.dx),
        onPanResponderRelease: (_, g) => {
          const back = () => Animated.spring(dx, { toValue: 0, useNativeDriver: true }).start();
          if (Math.abs(g.dx) > 90 || Math.abs(g.vx) > 1) {
            live.current.setOpen(false);
            // If the parent keeps it open, slide it back into place.
            requestAnimationFrame(() => {
              if (live.current.isOpen) back();
            });
          } else back();
        },
        onPanResponderTerminate: () => Animated.spring(dx, { toValue: 0, useNativeDriver: true }).start(),
      }),
    [dx],
  );

  if (!mounted) return null;
  const slide = show.interpolate({ inputRange: [0, 1], outputRange: [position === "top" ? -24 : 24, 0] });

  return (
    <Animated.View
      {...pan.panHandlers}
      accessibilityLiveRegion="polite"
      style={[
        styles.toast,
        position === "top" ? { top: insets.top + 8 } : { bottom: insets.bottom + 12 },
        {
          backgroundColor: c.inverseBg,
          borderColor: c.inverseLine,
          opacity: show,
          transform: [{ translateY: slide }, { translateX: dx }],
        },
      ]}
    >
      <View style={[styles.dot, { backgroundColor: dot }]} />
      <View style={styles.text}>
        <Text style={[styles.title, { color: c.inverseInk }]}>{title}</Text>
        {description ? <Text style={[styles.description, { color: c.inverseInk }]}>{description}</Text> : null}
      </View>
      {actionLabel ? (
        <Pressable
          accessibilityRole="button"
          accessibilityHint={actionAltText}
          hitSlop={8}
          onPress={() => {
            onAction?.();
            setOpen(false);
          }}
          style={styles.action}
        >
          <Text style={[styles.actionText, { color: c.accentSecondary }]}>{actionLabel}</Text>
        </Pressable>
      ) : null}
      <Pressable accessibilityRole="button" accessibilityLabel={closeLabel} hitSlop={12} onPress={() => setOpen(false)}>
        <Text style={{ color: c.inverseInk, opacity: 0.6, fontSize: 14 }}>✕</Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    left: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: radius.lg,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  text: { flex: 1, gap: 2 },
  title: { fontSize: 14.5, fontWeight: "600" },
  description: { fontSize: 13, opacity: 0.75 },
  action: { paddingHorizontal: 4, paddingVertical: 6 },
  actionText: { fontSize: 14, fontWeight: "600" },
});
