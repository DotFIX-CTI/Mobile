// CardNotificacao.tsx
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Shadows,
  Spacing,
} from "@/constants/theme";
import { formatarDataHora } from "@/service/dates";

interface CardNotificacaoProps {
  titulo?: string;
  dataCriado: string;
  // [INTEGRAÇÃO] Ação executada ao tocar no card (abre o agendamento e
  // remove a notificação da lista).
  onPress?: () => void;
}

export default function CardNotificacao({
  titulo = "Novo agendamento",
  dataCriado,
  onPress,
}: CardNotificacaoProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityLabel={titulo}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressionado]}
    >
      <Image
        style={styles.imagem}
        source={require("@/assets/imgs/notificacao.png")}
      />
      <View style={styles.textos}>
        <Text style={styles.titulo} numberOfLines={1}>
          Novo Agendamento
        </Text>
        <Text style={styles.data}>{formatarDataHora(dataCriado)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    minHeight: 96,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing["3xl"],
    paddingHorizontal: Spacing["4xl"],
    paddingVertical: Spacing["3xl"],
    borderRadius: Radius["2xl"],
    borderWidth: 2,
    borderColor: Brand.bordaSuave,
    backgroundColor: Brand.white,
    ...Shadows.soft,
  },
  cardPressionado: {
    opacity: 0.7,
  },
  imagem: {
    width: 56,
    height: 56,
  },
  textos: {
    flex: 1,
    gap: Spacing.xs,
  },
  titulo: {
    fontSize: FontSize["4xl"],
    fontWeight: FontWeight.bold,
    color: Brand.azulEscuro,
  },
  data: {
    fontSize: FontSize.base,
    color: Brand.textoSecundario,
  },
});
