import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import {
  Brand,
  FontSize,
  FontWeight,
  Layout,
  Radius,
  Shadows,
  Spacing,
} from "@/constants/theme";
import { getApiErrorMessage } from "@/service/api-error";
import { listarFuncionarios } from "@/service/endpoints/funcionarios";
import Main from "@/utils/main";
import React from "react";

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
    <Main background>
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
    </Main>
  );
}

const estilos = StyleSheet.create({
  main: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Layout.authPadding,
    flexDirection: "column",
  },

  logo: {
    width: 102,
    height: 43,
    marginBottom: Spacing["7xl"],
  },

  titulo: {
    fontSize: FontSize["5xl"],
    fontWeight: FontWeight.bold,
    color: Brand.azulEscuro,
    marginBottom: Spacing.lg,
  },

  subtitulo: {
    fontSize: FontSize.lg,
    textAlign: "center",
    color: Brand.azulEscuro,
    opacity: 0.75,
    marginBottom: 92,
  },

  viewDeRecuperar: {
    backgroundColor: Brand.white,
    width: Layout.cardWidth,
    minHeight: 141,
    padding: Spacing["2xl"],
    borderWidth: 0.3,
    borderColor: Brand.bordaForte,
    flexDirection: "column",
    borderRadius: Radius.lg,
    marginBottom: Spacing["4xl"],
    ...Shadows.soft,
  },

  label: {
    color: Brand.azulPrincipal,
    fontWeight: FontWeight.semibold,
    fontSize: FontSize.xs,
    marginBottom: Spacing.sm,
  },

  imagemTextInput: {
    position: "absolute",
    left: 21,
    top: 42,
  },

  input: {
    borderColor: Brand.bordaSuave,
    borderWidth: 0.7,
    borderRadius: Radius.sm,
    paddingBottom: 0,
    paddingTop: 0,
    paddingLeft: 25,
    fontSize: FontSize.xxs,
    width: Layout.inputWidth,
    height: 29,
    marginBottom: Spacing.xl,
  },

  textoErro: {
    width: Layout.inputWidth,
    marginBottom: Spacing.md,
    color: Brand.atrasados,
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
  },

  botaoDesabilitado: {
    opacity: 0.65,
  },

  botaoEsqueceu: {
    width: Layout.inputWidth,
    height: 39,
    backgroundColor: Brand.azulPrincipal,
    borderRadius: Radius.sm,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  imagemBotaoEsqueceu: {
    width: 17,
    height: 17,
    marginRight: Spacing.sm,
  },

  textoBotaoEsqueceu: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Brand.white,
  },

  viewBotaoVoltar: {
    width: Layout.cardWidth,
    height: 40,
    flexDirection: "row",
    justifyContent: "flex-start",
  },

  botaoVoltar: {
    width: 145,
    height: 39,
    borderWidth: 1.4,
    borderColor: Brand.azulPrincipal,
    borderRadius: Radius.sm,
    backgroundColor: Brand.white,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  imagemBotaoVoltar: {
    width: 17,
    height: 17,
    marginRight: Spacing.xs,
  },

  textoBotaoVoltar: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Brand.azulPrincipal,
  },
});
