import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { Brand, FontSize, Layout, Radius, Spacing } from "@/constants/theme";

interface CardUsuarioProps {
  nome: string;
  email: string;
  /** URL absoluta da foto vinda da API. */
  foto?: string | null;
  editavel?: boolean;
  onEdit?: () => void;
}

export default function Cardusuario({
  nome,
  email,
  foto,
  editavel = true,
  onEdit,
}: CardUsuarioProps) {
  const router = useRouter();
  const source = foto ? { uri: foto } : require("@/assets/imgs/Foto.png");

  const editar = onEdit ?? (() => router.push("/editarperfil"));

  return (
    <View style={estilos.card}>
      <Image style={estilos.imagemFuncionario} source={source} />

      <View style={estilos.informacaoFuncionario}>
        <Text style={estilos.nomeFuncionario} numberOfLines={1}>
          {nome}
        </Text>
        <Text style={estilos.emailFuncionario} numberOfLines={1}>
          {email}
        </Text>
      </View>

      {editavel ? (
        <Pressable
          style={estilos.botaoEditar}
          onPress={editar}
          accessibilityRole="button"
          accessibilityLabel={`Editar ${nome}`}
        >
          <Image
            style={estilos.imagemEditar}
            source={require("@/assets/imgs/Editar.png")}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  card: {
    width: Layout.cardWidth,
    height: 116,
    borderRadius: Radius.md,
    borderColor: Brand.bordaForte,
    borderWidth: 0.3,
    paddingBottom: Spacing["2xl"],
    paddingLeft: Spacing["2xl"],
    flexDirection: "row",
    marginBottom: Spacing["4xl"],
  },

  imagemFuncionario: {
    width: 87,
    borderRadius: Radius.sm,
    height: 87,
    marginTop: Spacing["2xl"],
    marginRight: Spacing.lg,
    backgroundColor: Brand.azulClaro,
  },

  informacaoFuncionario: {
    flexDirection: "column",
    marginTop: Spacing["2xl"],
    flex: 1,
    marginRight: Spacing.md,
  },

  nomeFuncionario: {
    fontSize: FontSize.base,
    color: Brand.azulEscuro,
  },

  emailFuncionario: {
    fontSize: FontSize.base,
    color: Brand.azulEscuro,
    opacity: 0.75,
  },

  botaoEditar: {
    width: 38,
    height: 36,
    borderBottomLeftRadius: 21,
    borderTopRightRadius: Radius.md,
    backgroundColor: Brand.azulPrincipal,
    justifyContent: "center",
    alignItems: "center",
  },

  imagemEditar: {
    width: 17,
    height: 17,
  },
});
