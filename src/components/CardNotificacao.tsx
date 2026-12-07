import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";

import { Brand, FontSize, FontWeight, Radius, Shadows, Spacing } from "@/constants/theme";
import { formatarDataHora } from "@/service/dates";

interface CardNotificacaoProps {
  dataCriado: string;
  titulo?: string;
  mensagem?: string;
  onPress?: () => void;
}

export default function CardNotificacao({
  dataCriado,
  titulo = "Novo agendamento",
  mensagem,
  onPress,
}: CardNotificacaoProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : undefined}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.iconeWrap}>
        <Image
          style={styles.icone}
          source={require("@/assets/imgs/notificacao.png")}
          resizeMode="contain"
        />
      </View>

      <View style={styles.conteudo}>
        <Text style={styles.titulo} numberOfLines={1}>
          {titulo}
        </Text>
        {mensagem ? (
          <Text style={styles.mensagem} numberOfLines={2}>
            {mensagem}
          </Text>
        ) : null}
        <Text style={styles.data}>{formatarDataHora(dataCriado)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    minHeight: 88,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xl,
    padding: Spacing["2xl"],
    borderRadius: Radius["2xl"],
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
    ...Shadows.card,
  },
  pressed: {
    opacity: 0.75,
  },
  iconeWrap: {
    width: 52,
    height: 52,
    borderRadius: Radius.xl,
    backgroundColor: Brand.azulClaro,
    alignItems: "center",
    justifyContent: "center",
  },
  icone: {
    width: 30,
    height: 30,
  },
  conteudo: {
    flex: 1,
    gap: Spacing.xxs,
  },
  titulo: {
    color: Brand.azulEscuro,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
  mensagem: {
    color: Brand.textoSecundario,
    fontSize: FontSize.md,
  },
  data: {
    color: Brand.cinza,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
  },
});
