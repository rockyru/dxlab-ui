import * as React from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { radius, useDxColors } from "@/lib/dx-tokens";
import { DxToolApproval, type DxToolCall } from "./tool-approval";

/**
 * A message in the Vercel AI SDK's UIMessage shape, so `useChat().messages`
 * can be passed straight in. Text parts are shown as bubbles, tool parts
 * (`tool-<name>` or `dynamic-tool`) as approval cards; other parts are skipped.
 */
export interface DxChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  parts: Array<{ type: string; text?: string; toolName?: string } & Partial<Omit<DxToolCall, "toolName">>>;
}

/** The AI SDK's `useChat().status`. */
export type DxChatStatus = "ready" | "submitted" | "streaming" | "error";

export interface DxAgentChatProps {
  messages: DxChatMessage[];
  value: string;
  onValueChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  status?: DxChatStatus;
  /** Shown while streaming, in place of Send. */
  onStop?: () => void;
  /** Answers a tool approval inside the conversation. */
  onToolRespond?: (response: { toolCallId: string; approved: boolean }) => void;
  placeholder?: string;
  modelName?: string;
  /** Height of any header above the chat, so the keyboard does not cover the composer. */
  keyboardOffset?: number;
}

function toolCallOf(part: DxChatMessage["parts"][number]): DxToolCall | null {
  const isTool = part.type.startsWith("tool-") || part.type === "dynamic-tool";
  if (!isTool || !part.toolCallId || !part.state) return null;
  return {
    toolCallId: part.toolCallId,
    toolName: part.type === "dynamic-tool" ? (part.toolName ?? "tool") : part.type.slice(5),
    state: part.state,
    input: part.input,
    output: part.output,
    errorText: part.errorText,
    approval: part.approval,
  };
}

/** A full-screen agent conversation: bubbles, inline tool approvals and a composer that sits above the keyboard. */
export function DxAgentChat({
  messages,
  value,
  onValueChange,
  onSubmit,
  status = "ready",
  onStop,
  onToolRespond,
  placeholder = "Message the agent…",
  modelName,
  keyboardOffset = 0,
}: DxAgentChatProps) {
  const c = useDxColors();
  const insets = useSafeAreaInsets();
  const list = React.useRef<FlatList<DxChatMessage>>(null);
  // Follow new content only while the reader is at the bottom, not while reading history.
  const atBottom = React.useRef(true);
  const busy = status === "submitted" || status === "streaming";
  const canSend = !busy && value.trim().length > 0;
  const send = () => {
    if (!canSend) return;
    atBottom.current = true;
    onSubmit?.(value.trim());
  };
  const visible = messages.filter((m) => m.role !== "system");

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={keyboardOffset}
    >
      <FlatList
        ref={list}
        data={visible}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={64}
        onScroll={({ nativeEvent: { contentOffset, contentSize, layoutMeasurement } }) => {
          atBottom.current = contentSize.height - contentOffset.y - layoutMeasurement.height < 48;
        }}
        onContentSizeChange={() => {
          if (atBottom.current) list.current?.scrollToEnd({ animated: true });
        }}
        renderItem={({ item }) => {
          const mine = item.role === "user";
          return (
            <View style={[styles.message, mine ? styles.mine : styles.theirs]}>
              {item.parts.map((part, i) => {
                const call = toolCallOf(part);
                if (call) {
                  return (
                    <View key={call.toolCallId} style={styles.tool}>
                      <DxToolApproval toolCall={call} onRespond={onToolRespond} />
                    </View>
                  );
                }
                if (part.type !== "text" || !part.text) return null;
                return (
                  <View
                    key={i}
                    style={[
                      styles.bubble,
                      mine
                        ? { backgroundColor: c.accentFill, borderBottomRightRadius: 4 }
                        : { backgroundColor: c.recess, borderBottomLeftRadius: 4 },
                    ]}
                  >
                    <Text selectable style={[styles.text, { color: mine ? c.onAccent : c.ink }]}>
                      {part.text}
                    </Text>
                  </View>
                );
              })}
            </View>
          );
        }}
        ListFooterComponent={
          status === "submitted" ? (
            <View accessibilityLabel="Agent is thinking" style={[styles.theirs, styles.thinking]}>
              <ActivityIndicator size="small" color={c.muted} />
            </View>
          ) : status === "error" ? (
            <Text accessibilityLiveRegion="polite" style={[styles.errorText, { color: c.danger }]}>
              Something went wrong. Try sending again.
            </Text>
          ) : undefined
        }
      />
      <View
        style={[styles.composer, { borderTopColor: c.line, backgroundColor: c.paper, paddingBottom: Math.max(insets.bottom, 10) }]}
      >
        {modelName ? <Text style={[styles.model, { color: c.muted }]}>{modelName}</Text> : null}
        <View style={styles.row}>
          <TextInput
            value={value}
            onChangeText={onValueChange}
            placeholder={placeholder}
            placeholderTextColor={c.muted}
            selectionColor={c.accent}
            accessibilityLabel="Message"
            multiline
            style={[styles.input, { color: c.ink, backgroundColor: c.surfaceSubtle, borderColor: c.borderInput }]}
          />
          {status === "streaming" && onStop ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Stop"
              onPress={onStop}
              style={[styles.send, { backgroundColor: c.charcoal }]}
            >
              <View style={[styles.stop, { backgroundColor: c.inverseInk }]} />
            </Pressable>
          ) : (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Send"
              accessibilityState={{ disabled: !canSend }}
              disabled={!canSend}
              onPress={send}
              style={[styles.send, { backgroundColor: canSend ? c.accentFill : c.recess }]}
            >
              <Text style={[styles.arrow, { color: canSend ? c.onAccent : c.muted }]}>↑</Text>
            </Pressable>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { padding: 16, gap: 12 },
  message: { gap: 8, maxWidth: "86%" },
  mine: { alignSelf: "flex-end", alignItems: "flex-end" },
  theirs: { alignSelf: "flex-start", alignItems: "flex-start" },
  bubble: { borderRadius: radius.lg * 1.6, paddingHorizontal: 14, paddingVertical: 10 },
  text: { fontSize: 16, lineHeight: 22 },
  tool: { alignSelf: "stretch", minWidth: 280 },
  thinking: { paddingVertical: 8, paddingHorizontal: 4 },
  errorText: { fontSize: 14, paddingVertical: 4 },
  composer: { borderTopWidth: StyleSheet.hairlineWidth, paddingHorizontal: 12, paddingTop: 8, gap: 6 },
  model: { fontSize: 12, paddingLeft: 4 },
  row: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 140,
    fontSize: 16,
    paddingHorizontal: 14,
    paddingTop: 11,
    paddingBottom: 11,
    borderWidth: 1,
    borderRadius: 22,
  },
  send: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  arrow: { fontSize: 20, fontWeight: "700" },
  stop: { width: 14, height: 14, borderRadius: 3 },
});
