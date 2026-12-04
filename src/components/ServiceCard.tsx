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
  dataHora: string;
  prazo: string;
  prazoColor?: string;
};

export default function ServiceCard({
  categoria,
  titulo,
  dataHora,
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
        <View style={styles.timeIconWrap}>
          <Clock color={Brand.azulPrincipal} size={22} strokeWidth={2.2} />
        </View>
        <View style={styles.timeTextWrap}>
          <Text style={styles.timeLabel}>Data e hora do serviço</Text>
          <Text style={styles.time}>{dataHora}</Text>
        </View>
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
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    borderColor: Brand.azulClaro,
    backgroundColor: Brand.fundoAzulado,
  },
  timeIconWrap: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Brand.white,
    alignItems: "center",
    justifyContent: "center",
  },
  timeTextWrap: {
    flex: 1,
    gap: 2,
  },
  timeLabel: {
    color: Brand.textoSecundario,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
  },
  time: {
    color: Brand.azulPrincipal,
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.bold,
  },
});
