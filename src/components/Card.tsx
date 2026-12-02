import { StyleSheet, View, type ViewProps } from "react-native";

import { Brand, Radius, Shadows, Spacing } from "@/constants/theme";
import React from "react";

export default function Card({ style, ...props }: ViewProps) {
  return <View style={[styles.card, style]} {...props} />;
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing["3xl"],
    gap: Spacing.lg,
    borderRadius: Radius["2xl"],
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
    ...Shadows.card,
  },
});
