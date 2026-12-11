import * as React from "react";
import { AccessibilityInfo, Animated, Easing, StyleSheet, Text, View } from "react-native";
import { fonts, radius, useDxColors } from "@/lib/dx-tokens";

export interface DxRunStep {
  id: string;
  label: string;
  /** What the step is. Shown as a small tag. */
  kind?: "tool" | "model" | "reasoning" | "message";
  state: "pending" | "running" | "done" | "error" | "skipped";
  /** Start, in ms from the start of the run. */
  startMs: number;
  /** Length in ms. Leave it out while the step is still running. */
  durationMs?: number;
  detail?: string;
}

export interface DxRunTimelineProps {
  steps: DxRunStep[];
  title?: string;
  /** Length of the run in ms. Defaults to the end of the last step. */
  totalMs?: number;
}

const STATE_LABEL: Record<DxRunStep["state"], string> = {
  pending: "Pending",
  running: "Running",
  done: "Done",
  error: "Failed",
  skipped: "Skipped",
};

function formatMs(ms: number) {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  if (ms < 59_500) return `${(ms / 1000).toFixed(ms < 9_950 ? 1 : 0)}s`;
  // Round to whole seconds first, so 119.7s reads "2m 0s", not "1m 60s".
  const total = Math.round(ms / 1000);
  return `${Math.floor(total / 60)}m ${total % 60}s`;
}

function usePulse() {
  const v = React.useRef(new Animated.Value(1)).current;
  React.useEffect(() => {
    let loop: Animated.CompositeAnimation | undefined;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (reduce) return;
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(v, { toValue: 0.45, duration: 600, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
          Animated.timing(v, { toValue: 1, duration: 600, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        ]),
      );
      loop.start();
    });
    return () => loop?.stop();
  }, [v]);
  return v;
}

/** The steps of an agent run on one time axis. Label above, full-width bar below, to fit a phone. */
export function DxRunTimeline({ steps, title = "Run timeline", totalMs }: DxRunTimelineProps) {
  const c = useDxColors();
  const pulse = usePulse();
  const total = totalMs || Math.max(1, ...steps.map((s) => s.startMs + (s.durationMs ?? 0)));
  const bar = (s: DxRunStep) => {
    const length = s.durationMs ?? (s.state === "running" ? total - s.startMs : 0);
    const left = Math.min(100, (s.startMs / total) * 100);
    const width = Math.max(1.2, Math.min(100 - left, (length / total) * 100));
    return { left: `${left}%` as const, width: `${width}%` as const };
  };
  const fill = { pending: c.borderStrong, skipped: c.borderStrong, done: c.successSolid, error: c.dangerSolid, running: c.accent };

  return (
    <View style={[styles.card, { backgroundColor: c.paper, borderColor: c.line }]}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={[styles.title, { color: c.ink }]}>
          {title}
        </Text>
        <Text style={[styles.mono, { color: c.muted }]}>{formatMs(total)}</Text>
      </View>
      {steps.map((s) => {
        const quiet = s.state === "pending" || s.state === "skipped";
        const stateColor = s.state === "error" ? c.danger : s.state === "running" ? c.accentInk : c.muted;
        return (
          <View
            key={s.id}
            accessible
            accessibilityLabel={`${s.label}, ${STATE_LABEL[s.state]}${
              s.durationMs !== undefined ? `, ${formatMs(s.durationMs)}` : ""
            }, started at ${formatMs(s.startMs)}${s.detail ? `. ${s.detail}` : ""}`}
            style={styles.step}
          >
            <View style={styles.stepTop}>
              <Text numberOfLines={1} style={[styles.label, { color: quiet ? c.muted : c.ink }]}>
                {s.label}
              </Text>
              {s.kind ? <Text style={[styles.kind, { color: c.muted }]}>{s.kind}</Text> : null}
              <Text style={[styles.mono, { color: stateColor }]}>{STATE_LABEL[s.state]}</Text>
              {s.durationMs !== undefined ? <Text style={[styles.mono, { color: c.muted }]}>{formatMs(s.durationMs)}</Text> : null}
            </View>
            <View style={[styles.track, { backgroundColor: c.surfaceSubtle }]}>
              <Animated.View
                style={[
                  styles.fill,
                  bar(s),
                  { backgroundColor: fill[s.state], opacity: s.state === "running" ? pulse : 1 },
                ]}
              />
            </View>
            {s.detail ? <Text style={[styles.detail, { color: c.muted }]}>{s.detail}</Text> : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: radius.lg, padding: 14, gap: 12 },
  header: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between" },
  title: { fontSize: 15, fontWeight: "600" },
  step: { gap: 5 },
  stepTop: { flexDirection: "row", alignItems: "baseline", gap: 8 },
  label: { flex: 1, fontSize: 14 },
  kind: { fontFamily: fonts.mono, fontSize: 11 },
  mono: { fontFamily: fonts.mono, fontSize: 12 },
  track: { height: 8, borderRadius: 4, overflow: "hidden" },
  fill: { position: "absolute", top: 0, bottom: 0, borderRadius: 4 },
  detail: { fontFamily: fonts.mono, fontSize: 11.5 },
});
