import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";

import { Brand, FontWeight, Radius } from "@/constants/theme";

interface AvatarProps {
  nome: string | null | undefined;
  /** URL absoluta da foto. Quando ausente, mostra a inicial do nome. */
  foto?: string | null;
  size?: number;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

/** Iniciais do nome: primeira letra do primeiro e do último nome. */
export function iniciaisDoNome(nome: string | null | undefined): string {
  const partes = (nome ?? "").trim().split(/\s+/).filter(Boolean);

  if (partes.length === 0) return "?";

  const primeira = partes[0]?.charAt(0) ?? "";
  const ultima =
    partes.length > 1 ? (partes[partes.length - 1]?.charAt(0) ?? "") : "";

  return `${primeira}${ultima}`.toUpperCase();
}

/**
 * Foto de perfil do usuário.
 * Se não houver foto cadastrada, exibe a inicial do nome em vez de uma
 * imagem genérica — assim cada usuário tem um avatar próprio.
 */
export default function Avatar({
  nome,
  foto,
  size = 48,
  style,
  textStyle,
}: AvatarProps) {
  return (
    <View
      style={[
        styles.base,
        { width: size, height: size, borderRadius: Radius.sm },
        !foto && styles.fallback,
        style,
      ]}
    >
      {foto ? (
        <Image
          source={{ uri: foto }}
          style={styles.imagem}
          resizeMode="cover"
        />
      ) : (
        <Text
          style={[
            styles.iniciais,
            { fontSize: Math.max(14, Math.round(size * 0.38)) },
            textStyle,
          ]}
          numberOfLines={1}
          allowFontScaling={false}
        >
          {iniciaisDoNome(nome)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  fallback: {
    backgroundColor: Brand.azulPrincipal,
  },
  imagem: {
    width: "100%",
    height: "100%",
  },
  iniciais: {
    color: Brand.white,
    fontWeight: FontWeight.bold,
  },
});
