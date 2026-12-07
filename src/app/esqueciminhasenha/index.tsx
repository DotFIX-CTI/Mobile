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
        Informe seu e-mail corporativo para receber um código de recuperação.
      </Text>
      <View style={estilos.viewDeRecuperar}>
<<<<<<< HEAD
        <Text style={estilos.label}>Email do Colaborador</Text>
=======
        <Text style={estilos.label}>E-mail do Colaborador</Text>
>>>>>>> e6d5f06 (feat:AcabouSoSubirParaMain)
        <View style={estilos.inputWrapper}>
          <Image
            style={estilos.imagemTextInput}
            source={require("@/assets/imgs/arroba.png")}
          />
          <TextInput
            style={estilos.input}
<<<<<<< HEAD
            placeholder="Digite seu email..."
=======
            placeholder="Digite seu e-mail..."
>>>>>>> e6d5f06 (feat:AcabouSoSubirParaMain)
            placeholderTextColor={Brand.cinza}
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
        </View>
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
    fontSize: FontSize["4xl"],
    fontWeight: FontWeight.bold,
    color: Brand.azulEscuro,
    marginBottom: Spacing.md,
    textAlign: "center",
  },

  subtitulo: {
    fontSize: FontSize.base,
    textAlign: "center",
    color: Brand.azulEscuro,
    opacity: 0.75,
    marginBottom: Spacing["6xl"],
    lineHeight: 20,
  },

  viewDeRecuperar: {
    backgroundColor: Brand.white,
    width: Layout.cardWidth,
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
    fontSize: FontSize.md,
    marginBottom: Spacing.sm,
  },

  inputWrapper: {
    position: "relative",
    justifyContent: "center",
    width: Layout.inputWidth,
    height: Layout.inputHeight,
    marginBottom: Spacing.xl,
  },

  imagemTextInput: {
    position: "absolute",
    left: Spacing.xl,
    top: 15,
    width: 18,
    height: 18,
    zIndex: 1,
  },

  input: {
    borderColor: Brand.bordaSuave,
    borderWidth: 1.5,
    borderRadius: Radius.md,
    paddingBottom: 0,
    paddingTop: 0,
    paddingLeft: 40,
    paddingRight: Spacing.xl,
    fontSize: FontSize.base,
    color: Brand.azulEscuro,
    backgroundColor: Brand.white,
    width: Layout.inputWidth,
    height: Layout.inputHeight,
  },

  textoErro: {
    width: Layout.inputWidth,
    marginBottom: Spacing.md,
    color: Brand.atrasados,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
  },

  botaoDesabilitado: {
    opacity: 0.65,
  },

  botaoEsqueceu: {
    width: Layout.inputWidth,
    height: Layout.buttonHeight,
    backgroundColor: Brand.azulPrincipal,
    borderRadius: Radius.md,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  imagemBotaoEsqueceu: {
    width: 18,
    height: 18,
    marginRight: Spacing.sm,
  },

  textoBotaoEsqueceu: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Brand.white,
  },

  viewBotaoVoltar: {
    width: Layout.cardWidth,
    height: 48,
    flexDirection: "row",
    justifyContent: "flex-start",
  },

  botaoVoltar: {
    width: 155,
    height: 48,
    borderWidth: 1.4,
    borderColor: Brand.azulPrincipal,
    borderRadius: Radius.md,
    backgroundColor: Brand.white,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  imagemBotaoVoltar: {
    width: 18,
    height: 18,
    marginRight: Spacing.xs,
  },

  textoBotaoVoltar: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Brand.azulPrincipal,
  },
});
