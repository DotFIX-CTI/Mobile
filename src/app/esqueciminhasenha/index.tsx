import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Brand } from "@/constants/theme";
import { getApiErrorMessage } from "@/service/api-error";
import { listarFuncionarios } from "@/service/endpoints/funcionarios";

export default function EsqueciMinhaSenha() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function enviarCodigo() {
    if (carregando) return;

    const emailLimpo = email.trim().toLowerCase();

    if (!emailLimpo || !emailLimpo.includes("@")) {
      setErro("Informe um e-mail válido.");
      return;
    }

    setErro(null);
    setCarregando(true);

    try {
      const funcionarios = await listarFuncionarios();
      const encontrado = funcionarios.find(
        (funcionario) => funcionario.email.toLowerCase() === emailLimpo,
      );

      if (!encontrado) {
        setErro("Nenhum funcionário encontrado com este e-mail.");
        return;
      }

      router.push({
        pathname: "/codigorecuperarsenha",
        params: {
          funcionarioID: String(encontrado.funcionarioID),
          email: encontrado.email,
        },
      });
    } catch (error) {
      setErro(
        getApiErrorMessage(
          error,
          "Não foi possível validar o e-mail. Tente novamente.",
        ),
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ImageBackground
      style={estilos.main}
      source={require("@/assets/imgs/Fundo.png")}
    >
      <Image
        style={estilos.logo}
        source={require("@/assets/imgs/LogoIcone.png")}
      />
      <Text style={estilos.titulo}>Esqueci minha senha</Text>
      <Text style={estilos.subtitulo}>
        Informe seu email corporativo para receber um código de recuperação
      </Text>
      <View style={estilos.viewDeRecuperar}>
        <Text style={estilos.label}>Email do Colaborador</Text>
        <Image
          style={estilos.imagemTextInput}
          source={require("@/assets/imgs/arroba.png")}
        />
        <TextInput
          style={estilos.input}
          placeholder="Digite seu email..."
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (erro) setErro(null);
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          editable={!carregando}
        />
        {erro ? <Text style={estilos.textoErro}>{erro}</Text> : null}
        <Pressable
          style={[
            estilos.botaoEsqueceu,
            carregando && estilos.botaoDesabilitado,
          ]}
          onPress={() => void enviarCodigo()}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color={Brand.white} size="small" />
          ) : (
            <>
              <Image
                style={estilos.imagemBotaoEsqueceu}
                source={require("@/assets/imgs/botaoMudarSenha.png")}
              />
              <Text style={estilos.textoBotaoEsqueceu}>
                Enviar código de recuperação
              </Text>
            </>
          )}
        </Pressable>
      </View>
      <View style={estilos.viewBotaoVoltar}>
        <Pressable style={estilos.botaoVoltar} onPress={() => router.push("/")}>
          <Image
            style={estilos.imagemBotaoVoltar}
            source={require("@/assets/imgs/botaoSair.png")}
          />
          <Text style={estilos.textoBotaoVoltar}>Voltar ao Login</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

const estilos = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 29,
    flexDirection: "column",
  },

  logo: {
    width: 102,
    height: 43,
    marginBottom: 36,
  },

  titulo: {
    fontSize: 23,
    fontWeight: "bold",
    color: "rgba(13, 38, 63, 1)",
    marginBottom: 11,
  },

  subtitulo: {
    fontSize: 15,
    textAlign: "center",
    color: "#0D263F",
    opacity: 0.75,
    marginBottom: 92,
  },

  viewDeRecuperar: {
    backgroundColor: "#FFFFFF",
    width: 335,
    minHeight: 141,
    padding: 14,
    boxShadow: "3px 3px 10px rgba(0, 63, 151, 0.1)",
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    flexDirection: "column",
    borderRadius: 12,
    marginBottom: 21,
  },

  label: {
    color: "#003F97",
    fontWeight: "600",
    fontSize: 11,
    marginBottom: 7,
  },

  imagemTextInput: {
    position: "absolute",
    left: 21,
    top: 42,
  },

  input: {
    borderColor: "rgba(13, 38, 63, 0.15)",
    borderWidth: 0.7,
    borderRadius: 7,
    paddingBottom: 0,
    paddingTop: 0,
    paddingLeft: 25,
    fontSize: 10,
    width: 306,
    height: 29,
    marginBottom: 12,
  },

  textoErro: {
    width: 306,
    marginBottom: 8,
    color: Brand.atrasados,
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },

  botaoDesabilitado: {
    opacity: 0.65,
  },

  botaoEsqueceu: {
    width: 306,
    height: 39,
    backgroundColor: "rgba(0, 63, 151, 1)",
    borderRadius: 7,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  imagemBotaoEsqueceu: {
    width: 17,
    height: 17,
    marginRight: 7,
  },

  textoBotaoEsqueceu: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  viewBotaoVoltar: {
    width: 335,
    height: 40,
    flexDirection: "row",
    justifyContent: "flex-start",
  },

  botaoVoltar: {
    width: 145,
    height: 39,
    borderWidth: 1.4,
    borderColor: "#003F97",
    borderRadius: 7,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  imagemBotaoVoltar: {
    width: 17,
    height: 17,
    marginRight: 3,
  },

  textoBotaoVoltar: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#003F97",
  },
});
