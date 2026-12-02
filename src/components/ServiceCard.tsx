import { Clock } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Shadows,
  Spacing,
} from "@/constants/theme";

type ServiceCardProps = {
  categoria: string;
  titulo: string;
  horaInicio: string;
  prazo: string;
  prazoColor?: string;
};

export default function ServiceCard({
  categoria,
  titulo,
  horaInicio,
  prazo,
  prazoColor = Brand.pendentes,
}: ServiceCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.titles}>
          <Text style={styles.categoria}>{categoria.toUpperCase()}</Text>
          <Text style={[styles.titulo, { color: prazoColor }]}>
            {titulo.toUpperCase()}
          </Text>
        </View>

        <View style={[styles.badge, { backgroundColor: prazoColor }]}>
          <Text style={styles.badgeText}>{prazo}</Text>
        </View>
      </View>

      <View style={styles.timeBox}>
        <Text style={styles.timeLabel}>Hora de Início do serviço:</Text>
        <Text style={styles.time}>{horaInicio}</Text>
        <Clock color={Brand.azulPrincipal} size={32} strokeWidth={2.2} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing["2xl"],
    gap: Spacing.xs,
    borderRadius: Radius["2xl"],
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
    ...Shadows.card,
  },
  top: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  titles: {
    flex: 1,
  },
  categoria: {
    color: Brand.textoSecundario,
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    letterSpacing: 0.5,
  },
  titulo: {
    fontSize: FontSize["3xl"],
    fontWeight: FontWeight.bold,
  },
  badge: {
    paddingHorizontal: Spacing["2xl"],
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
  },
  badgeText: {
    color: Brand.white,
    fontSize: FontSize.md,
    fontWeight: FontWeight.extrabold,
  },
  timeBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
    marginTop: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: Radius.lg,
    borderWidth: 2,
    borderColor: Brand.azulClaro,
  },
  timeLabel: {
    color: Brand.azulEscuro,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
  },
  time: {
    color: Brand.azulPrincipal,
    fontSize: FontSize["6xl"],
    fontWeight: FontWeight.semibold,
  },
});
