import * as React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { fonts, radius, useDxColors, type DxColors } from "@/lib/dx-tokens";
import { DxButton } from "./button";

/** The shape of a Vercel AI SDK tool part, so `part` can be passed straight in. */
export interface DxToolCall {
  toolCallId: string;
  toolName: string;
  state:
    | "input-streaming"
    | "input-available"
    | "approval-requested"
    | "approval-responded"
    | "output-available"
    | "output-error"
    | "output-denied";
  input?: unknown;
  output?: unknown;
  errorText?: string;
  /** The AI SDK's record of the person's answer, once there is one. */
  approval?: { approved?: boolean };
}

type Tone = "neutral" | "warning" | "success" | "danger";
type Verdict = { tone: Tone; label: string };

function verdictOf({ state, approval }: DxToolCall, pending: boolean): Verdict {
  switch (state) {
    case "input-streaming":
      return { tone: "neutral", label: "Preparing" };
    case "input-available":
      return pending ? { tone: "warning", label: "Waiting for you" } : { tone: "neutral", label: "Running" };
    case "approval-requested":
      return { tone: "warning", label: "Waiting for you" };
    case "approval-responded":
      if (approval?.approved === true) return { tone: "success", label: "Approved" };
      if (approval?.approved === false) return { tone: "danger", label: "Denied" };
      return { tone: "neutral", label: "Responded" };
    case "output-available":
      return { tone: "success", label: approval?.approved ? "Approved" : "Completed" };
    case "output-denied":
      return { tone: "danger", label: "Denied" };
    case "output-error":
      return { tone: "danger", label: "Failed" };
    default:
      return { tone: "neutral", label: state };
  }
}

function toneColors(c: DxColors, tone: Tone) {
  switch (tone) {
    case "warning":
      return { bg: c.warningBg, border: c.warningBorder, fg: c.warning, dot: c.warningSolid };
    case "success":
      return { bg: c.successBg, border: c.successBorder, fg: c.success, dot: c.successSolid };
    case "danger":
      return { bg: c.dangerBg, border: c.dangerBorder, fg: c.danger, dot: c.dangerSolid };
    default:
      return { bg: c.surfaceSubtle, border: c.line, fg: c.muted, dot: c.borderStrong };
  }
}

export interface DxToolApprovalProps {
  toolCall: DxToolCall;
  title?: string;
  /** Why the agent wants to run this tool, or what it will change. */
  description?: string;
  approveLabel?: string;
  denyLabel?: string;
  /**
   * Also ask in the `input-available` state, for AI SDK v5-style tools that
   * wait for your app to supply the result. Off by default, because tools
   * that run on their own pass through that state too.
   */
  approveOnInput?: boolean;
  onRespond?: (response: { toolCallId: string; approved: boolean }) => void;
}

/** Approve or deny an agent's tool call from your phone. */
export function DxToolApproval({
  toolCall,
  title = "Approval needed",
  description = "",
  approveLabel = "Approve",
  denyLabel = "Deny",
  approveOnInput = false,
  onRespond,
}: DxToolApprovalProps) {
  const c = useDxColors();
  const pending = toolCall.state === "approval-requested" || (approveOnInput && toolCall.state === "input-available");
  const verdict = verdictOf(toolCall, pending);
  const tone = toneColors(c, verdict.tone);
  const inputText = toolCall.input === undefined ? "" : JSON.stringify(toolCall.input, null, 2);
  // One answer per request: ignore further taps until the parent moves the call on.
  const [answered, setAnswered] = React.useState(false);
  React.useEffect(() => setAnswered(false), [toolCall.toolCallId, toolCall.state]);
  const respond = (approved: boolean) => {
    if (answered) return;
    setAnswered(true);
    onRespond?.({ toolCallId: toolCall.toolCallId, approved });
  };

  return (
    <View
      accessibilityLabel={`${title}, ${toolCall.toolName}, ${verdict.label}`}
      style={[styles.card, { backgroundColor: c.paper, borderColor: pending ? c.warningBorder : c.line }]}
    >
      <View style={styles.header}>
        <Text accessibilityRole="header" style={[styles.title, { color: c.ink }]}>
          {title}
        </Text>
        <View style={[styles.badge, { backgroundColor: tone.bg, borderColor: tone.border }]}>
          <View style={[styles.dot, { backgroundColor: tone.dot }]} />
          <Text style={[styles.badgeText, { color: tone.fg }]}>{verdict.label}</Text>
        </View>
      </View>
      {description ? <Text style={[styles.description, { color: c.muted }]}>{description}</Text> : null}
      <View style={styles.toolRow}>
        <Text style={[styles.toolLabel, { color: c.muted }]}>Tool</Text>
        <Text style={[styles.toolName, { color: c.ink, backgroundColor: c.surfaceSubtle, borderColor: c.line }]}>
          {toolCall.toolName}
        </Text>
      </View>
      {inputText ? (
        <ScrollView
          accessibilityLabel="Tool input"
          style={[styles.input, { backgroundColor: c.recess }]}
          contentContainerStyle={styles.inputContent}
          nestedScrollEnabled
        >
          <ScrollView horizontal nestedScrollEnabled>
            <Text selectable style={[styles.code, { color: c.ink }]}>
              {inputText}
            </Text>
          </ScrollView>
        </ScrollView>
      ) : null}
      {toolCall.errorText ? <Text style={[styles.error, { color: c.danger }]}>{toolCall.errorText}</Text> : null}
      {pending ? (
        <View style={styles.actions}>
          <DxButton variant="secondary" disabled={answered} onPress={() => respond(false)} style={styles.action}>
            {denyLabel}
          </DxButton>
          <DxButton variant="primary" loading={answered} onPress={() => respond(true)} style={styles.action}>
            {approveLabel}
          </DxButton>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: radius.lg, padding: 14, gap: 10 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10 },
  title: { flex: 1, fontSize: 15, fontWeight: "600" },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  badgeText: { fontSize: 12, fontWeight: "600" },
  description: { fontSize: 14, lineHeight: 20 },
  toolRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  toolLabel: { fontSize: 13 },
  toolName: {
    fontFamily: fonts.mono,
    fontSize: 13,
    fontWeight: "600",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderWidth: 1,
    borderRadius: radius.sm,
    overflow: "hidden",
  },
  input: { maxHeight: 180, borderRadius: radius.md },
  inputContent: { paddingHorizontal: 12, paddingVertical: 10 },
  code: { fontFamily: fonts.mono, fontSize: 12.5, lineHeight: 19 },
  error: { fontSize: 13 },
  // Full-width, equal buttons: easier to hit with a thumb than the web's right-aligned pair.
  actions: { flexDirection: "row", gap: 10, marginTop: 2 },
  action: { flex: 1, alignSelf: "auto" },
});
