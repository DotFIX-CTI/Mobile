import React from "react";
import { StyleSheet, Text, View } from "react-native";

import Card from "@/components/Card";
import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from "@/constants/theme";

type DescriptionCardProps = {
  descricao: string;
};

export default function DescriptionCard({ descricao }: DescriptionCardProps) {
  return (
    <Card>
      <View style={styles.row}>
        <Text style={styles.title}>Descrição do Serviço</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.descricao}>{descricao}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  descricao: {
    color: Brand.textoSecundario,
    borderRadius: Radius.md,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.corDeFundo,
    padding: Spacing.xs,
  },
  title: {
    color: Brand.azulEscuro,
    fontSize: FontSize["4xl"],
    fontWeight: FontWeight.semibold,
  },
});
