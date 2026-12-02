import type { LucideIcon } from "lucide-react-native";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from "@/constants/theme";
import React from "react";

type ActionButtonProps = {
  label: string;
  Icon: LucideIcon;
  onPress: () => void;
  variant?: "primary" | "warning";
  disabled?: boolean;
  loading?: boolean;
};

const VARIANTS = {
  primary: {
    background: Brand.azulPrincipal,
    border: Brand.azulPrincipal,
    color: Brand.white,
  },
  warning: {
    background: Brand.amareloClaro,
    border: Brand.pendentes,
    color: Brand.pendentes,
  },
} as const;

export default function ActionButton({
  label,
  Icon,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
}: ActionButtonProps) {
  const v = VARIANTS[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: v.background, borderColor: v.border },
        (disabled || loading) && styles.disabled,
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator color={v.color} size="small" />
      ) : (
        <>
          <Icon color={v.color} size={22} strokeWidth={2.2} />
          <Text style={[styles.label, { color: v.color }]}>{label}</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
    minHeight: 52,
    borderRadius: Radius.xl,
    borderWidth: 2,
  },
  label: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
  pressed: {
    opacity: 0.6,
  },
  disabled: {
    opacity: 0.55,
  },
});
