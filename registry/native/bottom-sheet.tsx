import * as React from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ease, radius, useDxColors } from "@/lib/dx-tokens";

export interface DxBottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  /** Pinned under the content, e.g. the sheet's actions. */
  footer?: React.ReactNode;
  /** Largest height as a share of the screen (0–1). */
  maxHeight?: number;
  /** Close by tapping the backdrop or dragging down. On by default. */
  dismissible?: boolean;
  children?: React.ReactNode;
}

const DURATION = 280;

function useReduceMotion() {
  const [reduce, setReduce] = React.useState(false);
  React.useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduce);
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduce);
    return () => sub.remove();
  }, []);
  return reduce;
}

/** A gesture-driven sheet for contextual actions: drag the handle down, tap outside or use Back to close. */
export function DxBottomSheet({
  open,
  onOpenChange,
  title,
  description,
  footer,
  maxHeight = 0.9,
  dismissible = true,
  children,
}: DxBottomSheetProps) {
  const c = useDxColors();
  const insets = useSafeAreaInsets();
  const { height: screen } = useWindowDimensions();
  const reduceMotion = useReduceMotion();
  const [mounted, setMounted] = React.useState(open);
  const offset = React.useRef(new Animated.Value(screen)).current;
  const sheetHeight = React.useRef(screen);
  // Latest values for the animation callbacks, which outlive the render that made them.
  const live = React.useRef({ open, reduceMotion, screen, onOpenChange });
  live.current = { open, reduceMotion, screen, onOpenChange };

  const animate = React.useCallback(
    (to: number, done?: () => void) =>
      Animated.timing(offset, {
        toValue: to,
        duration: live.current.reduceMotion ? 0 : DURATION,
        easing: Easing.bezier(...ease),
        useNativeDriver: true,
      }).start(({ finished }) => finished && done?.()),
    [offset],
  );

  React.useEffect(() => {
    if (open) {
      setMounted(true);
      offset.setValue(live.current.screen);
      const frame = requestAnimationFrame(() => animate(0));
      return () => cancelAnimationFrame(frame);
    }
    // Unmount only if the slide out finishes: reopening mid-way interrupts it.
    animate(sheetHeight.current, () => setMounted(false));
    return undefined;
  }, [open, animate, offset]);

  const close = React.useCallback(() => {
    live.current.onOpenChange(false);
    // If the parent keeps the sheet open (say, to confirm first), settle it back.
    requestAnimationFrame(() => {
      if (live.current.open) animate(0);
    });
  }, [animate]);

  const pan = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => dismissible && g.dy > 6 && Math.abs(g.dy) > Math.abs(g.dx),
        onPanResponderMove: (_, g) => offset.setValue(Math.max(0, g.dy)),
        onPanResponderRelease: (_, g) => {
          if (g.dy > sheetHeight.current * 0.3 || g.vy > 1.2) close();
          else animate(0);
        },
        onPanResponderTerminate: () => animate(0),
      }),
    [animate, close, dismissible, offset],
  );

  const backdrop = offset.interpolate({ inputRange: [0, screen], outputRange: [0.45, 0], extrapolate: "clamp" });

  return (
    <Modal visible={mounted} transparent animationType="none" statusBarTranslucent onRequestClose={dismissible ? close : () => {}}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: "#000", opacity: backdrop }]} />
      <Pressable
        style={StyleSheet.absoluteFill}
        accessibilityRole="button"
        accessibilityLabel="Close"
        disabled={!dismissible}
        onPress={close}
      />
      <Animated.View
        accessibilityViewIsModal
        onLayout={(e) => (sheetHeight.current = e.nativeEvent.layout.height)}
        style={[
          styles.sheet,
          {
            backgroundColor: c.paper,
            borderColor: c.line,
            maxHeight: screen * maxHeight,
            paddingBottom: Math.max(insets.bottom, 16),
            transform: [{ translateY: offset }],
          },
        ]}
      >
        <View {...pan.panHandlers} style={styles.grab}>
          <View style={[styles.handle, { backgroundColor: c.borderStrong }]} />
          {title ? (
            <Text accessibilityRole="header" style={[styles.title, { color: c.ink }]}>
              {title}
            </Text>
          ) : null}
          {description ? <Text style={[styles.description, { color: c.muted }]}>{description}</Text> : null}
        </View>
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} bounces={false}>
          {children}
        </ScrollView>
        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: radius.lg * 2,
    borderTopRightRadius: radius.lg * 2,
    borderWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: 0,
  },
  grab: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 4, gap: 4 },
  handle: { alignSelf: "center", width: 36, height: 5, borderRadius: 3, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "600" },
  description: { fontSize: 14, lineHeight: 20 },
  body: { flexGrow: 0 },
  bodyContent: { paddingHorizontal: 20, paddingVertical: 12, gap: 12 },
  footer: { paddingHorizontal: 20, paddingTop: 8, gap: 8 },
});
