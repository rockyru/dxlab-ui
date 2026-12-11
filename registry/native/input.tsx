import * as React from "react";
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";
import { fonts, radius, useDxColors } from "@/lib/dx-tokens";

export interface DxInputProps extends Omit<TextInputProps, "value" | "onChangeText"> {
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  description?: string;
  error?: string;
  prefix?: string;
  suffix?: string;
  mono?: boolean;
  /** Shows a clear button while there is text. */
  clearable?: boolean;
  inputRef?: React.Ref<React.ComponentRef<typeof TextInput>>;
}

export function DxInput({
  value = "",
  onValueChange,
  label,
  description,
  error,
  prefix,
  suffix,
  mono = false,
  clearable = false,
  editable = true,
  inputRef,
  onFocus,
  onBlur,
  style,
  ...rest
}: DxInputProps) {
  const c = useDxColors();
  const [focused, setFocused] = React.useState(false);
  const border = error ? c.danger : focused ? c.accent : c.borderInput;

  return (
    <View style={styles.field}>
      {label ? <Text style={[styles.label, { color: c.ink }]}>{label}</Text> : null}
      <View
        style={[
          styles.box,
          { borderColor: border, borderWidth: focused || error ? 1.5 : 1, backgroundColor: editable ? c.paper : c.recess },
        ]}
      >
        {prefix ? <Text style={[styles.affix, { color: c.muted }]}>{prefix}</Text> : null}
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={onValueChange}
          editable={editable}
          placeholderTextColor={c.muted}
          selectionColor={c.accent}
          accessibilityLabel={rest.accessibilityLabel ?? label}
          accessibilityHint={error || description}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[styles.input, { color: c.ink }, mono && { fontFamily: fonts.mono, fontSize: 14 }, style]}
          {...rest}
        />
        {clearable && value && editable ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear"
            hitSlop={10}
            onPress={() => onValueChange?.("")}
            style={[styles.clear, { backgroundColor: c.recess }]}
          >
            <Text style={{ color: c.muted, fontSize: 12, lineHeight: 14 }}>✕</Text>
          </Pressable>
        ) : null}
        {suffix ? <Text style={[styles.affix, { color: c.muted }]}>{suffix}</Text> : null}
      </View>
      {error ? (
        <Text accessibilityLiveRegion="polite" style={[styles.help, { color: c.danger }]}>
          {error}
        </Text>
      ) : description ? (
        <Text style={[styles.help, { color: c.muted }]}>{description}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  label: { fontSize: 14, fontWeight: "600" },
  box: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    borderRadius: radius.md,
  },
  input: { flex: 1, fontSize: 16, paddingVertical: 10 },
  affix: { fontSize: 15 },
  clear: { width: 20, height: 20, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  help: { fontSize: 13 },
});
