import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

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
  const source = foto
    ? { uri: foto }
    : require("@/assets/imgs/Foto.png");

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
    width: 335,
    height: 116,
    borderRadius: 10,
    borderColor: "rgba(13, 38, 63, 0.25)",
    borderWidth: 0.3,
    paddingBottom: 14,
    paddingLeft: 14,
    flexDirection: "row",
    marginBottom: 21,
  },

  imagemFuncionario: {
    width: 87,
    borderRadius: 7,
    height: 87,
    marginTop: 14,
    marginRight: 10,
    backgroundColor: "#E6EBF5",
  },

  informacaoFuncionario: {
    flexDirection: "column",
    marginTop: 14,
    flex: 1,
    marginRight: 8,
  },

  nomeFuncionario: {
    fontSize: 14,
    color: "rgba(13, 38, 63, 1)",
  },

  emailFuncionario: {
    fontSize: 14,
    color: "rgba(13, 38, 63, 1)",
    opacity: 0.75,
  },

  botaoEditar: {
    width: 38,
    height: 36,
    borderBottomLeftRadius: 21,
    borderTopRightRadius: 10,
    backgroundColor: "#003D9B",
    justifyContent: "center",
    alignItems: "center",
  },

  imagemEditar: {
    width: 17,
    height: 17,
  },
});
