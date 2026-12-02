import React from "react";
import { StyleSheet, Text, View } from "react-native";

import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from "@/constants/theme";

type OrderCounterProps = {
  count: number;
};

export default function OrderCounter({ count }: OrderCounterProps) {
  const label = count === 1 ? "Ordem de Serviço" : "Ordens de Serviço";

  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{count}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingLeft: Spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  badge: {
    minWidth: 30,
    height: 30,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.pill,
    backgroundColor: Brand.azulPrincipal,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: Brand.white,
    fontSize: FontSize["4xl"],
    fontWeight: FontWeight.semibold,
  },
  label: {
    color: Brand.azulEscuro,
    fontSize: FontSize["3xl"],
    fontWeight: FontWeight.semibold,
  },
});
