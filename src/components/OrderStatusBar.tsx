import { Info } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from "@/constants/theme";

type OrderStatusBarProps = {
  protocolo: string;
  status: string;
};

export default function OrderStatusBar({
  protocolo,
  status,
}: OrderStatusBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Info color={Brand.white} size={28} strokeWidth={2} />
        <Text style={styles.protocolo}>OS #{protocolo}</Text>
      </View>

      <View style={styles.statusPill}>
        <Text style={styles.statusText}>{status.toUpperCase()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.sm,
    borderRadius: Radius.pill,
    backgroundColor: Brand.azulPrincipal,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingLeft: Spacing.xs,
  },
  protocolo: {
    color: Brand.white,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
  statusPill: {
    borderWidth: 2,
    borderColor: Brand.white,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing["3xl"],
    paddingVertical: Spacing.xs,
  },
  statusText: {
    color: Brand.white,
    fontSize: FontSize.md,
    fontWeight: FontWeight.extrabold,
  },
});
