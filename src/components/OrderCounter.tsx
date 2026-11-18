import { StyleSheet, Text, View } from "react-native";

import { Brand } from "@/constants/theme";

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
    paddingLeft: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  badge: {
    minWidth: 30,
    height: 30,
    paddingHorizontal: 8,
    borderRadius: 15,
    backgroundColor: Brand.azulPrincipal,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: Brand.white,
    fontSize: 19,
    fontWeight: "600",
  },
  label: {
    color: Brand.azulEscuro,
    fontSize: 18,
    fontWeight: "600",
  },
});
