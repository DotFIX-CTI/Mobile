import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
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
import { redefinirSenha } from "@/service/endpoints/autenticacao";
import Main from "@/utils/main";
import React from "react";

export default function MudarSenha() {
  const router = useRouter();
  const { email, codigo } = useLocalSearchParams<{
    email?: string;
    codigo?: string;
  }>();

  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function confirmar() {
    if (salvando) return;

    if (!email || !codigo || codigo.length !== 6) {
      setErro("Faça a recuperação novamente a partir da tela de e-mail.");
      return;
    }

    if (novaSenha.length < 8) {
      setErro("A senha deve ter ao menos 8 caracteres.");
      return;
    }

    if (!/\d/.test(novaSenha) || !/[^A-Za-z0-9]/.test(novaSenha)) {
      setErro(
        "A senha deve conter ao menos um número e um símbolo (!, @, #...).",
      );
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setErro("As senhas não conferem.");
      return;
    }

    setErro(null);
    setSalvando(true);

    try {
      await redefinirSenha({ email, codigo, novaSenha });
      Alert.alert(
        "Senha atualizada",
        "Sua senha foi alterada com sucesso. Entre novamente.",
      );
      router.replace("/");
    } catch (error) {
      setErro(getApiErrorMessage(error, "Não foi possível alterar a senha."));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Main background>
      <Image
        style={estilos.logo}
        source={require("@/assets/imgs/LogoIcone.png")}
      />
      <Text style={estilos.titulo}>Crie sua nova senha</Text>
      <Text style={estilos.subtitulo}>
        Sua senha deve ter ao menos 8 caracteres, incluindo pelo menos um símbolo
        (!, @, #...) e um número (1, 2, 3...).
      </Text>
      <View style={estilos.view}>
        <Text style={estilos.labelNovaSenha}>Nova Senha</Text>
        <TextInput
          style={estilos.inputNovaSenha}
          placeholder="Digite sua senha..."
          placeholderTextColor={Brand.cinza}
          value={novaSenha}
          onChangeText={(text) => {
            setNovaSenha(text);
            if (erro) setErro(null);
          }}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          editable={!salvando}
        />
        <Text style={estilos.labelConfirmar}>Confirmar Nova Senha</Text>
        <TextInput
          style={estilos.inputConfirmar}
          placeholder="Confirme sua senha..."
          placeholderTextColor={Brand.cinza}
          value={confirmarSenha}
          onChangeText={(text) => {
            setConfirmarSenha(text);
            if (erro) setErro(null);
          }}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          editable={!salvando}
        />
        {erro ? <Text style={estilos.textoErro}>{erro}</Text> : null}
        <Pressable
          style={[
            estilos.botaoConfirmarSenha,
            salvando && estilos.botaoDesabilitado,
          ]}
          onPress={() => void confirmar()}
          disabled={salvando}
        >
          {salvando ? (
            <ActivityIndicator color={Brand.white} size="small" />
          ) : (
            <>
              <Image
                style={estilos.imagemConfirmarSenha}
                source={require("@/assets/imgs/botaoConfirmarSenha.png")}
              />
              <Text style={estilos.textoConfirmarSenha}>
                Confirmar nova senha
              </Text>
            </>
          )}
        </Pressable>
      </View>
      <View style={estilos.viewBotaoVoltar}>
        <Pressable
          style={estilos.botaoVoltarLogin}
          onPress={() => router.replace("/")}
        >
          <Image
            style={estilos.imagemBotaoVoltarLogin}
            source={require("@/assets/imgs/botaoSair.png")}
          />
          <Text style={estilos.textoBotaoVoltarLogin}>Voltar ao Login</Text>
        </Pressable>
      </View>
    </Main>
  );
}

const estilos = StyleSheet.create({
  main: {
    flex: 1,
    padding: Layout.authPadding,
    justifyContent: "center",
    alignItems: "center",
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
    marginBottom: Spacing.md,
    color: Brand.azulEscuro,
    textAlign: "center",
  },
  subtitulo: {
    fontSize: FontSize.base,
    marginBottom: Spacing["6xl"],
    textAlign: "center",
    color: Brand.azulEscuro,
    opacity: 0.75,
    lineHeight: 20,
  },
  view: {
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
  labelNovaSenha: {
    color: Brand.azulPrincipal,
    fontWeight: FontWeight.semibold,
    fontSize: FontSize.md,
    marginBottom: Spacing.sm,
  },
  inputNovaSenha: {
    borderColor: Brand.bordaSuave,
    borderWidth: 1.5,
    borderRadius: Radius.md,
    paddingBottom: 0,
    paddingTop: 0,
    paddingHorizontal: Spacing.xl,
    fontSize: FontSize.base,
    width: Layout.inputWidth,
    height: Layout.inputHeight,
    marginBottom: Spacing["2xl"],
    color: Brand.azulEscuro,
    backgroundColor: Brand.white,
  },
  labelConfirmar: {
    color: Brand.azulPrincipal,
    fontWeight: FontWeight.semibold,
    fontSize: FontSize.md,
    marginBottom: Spacing.sm,
  },
  inputConfirmar: {
    borderColor: Brand.bordaSuave,
    borderWidth: 1.5,
    borderRadius: Radius.md,
    paddingBottom: 0,
    paddingTop: 0,
    paddingHorizontal: Spacing.xl,
    fontSize: FontSize.base,
    width: Layout.inputWidth,
    height: Layout.inputHeight,
    marginBottom: Spacing.xl,
    color: Brand.azulEscuro,
    backgroundColor: Brand.white,
  },
  textoErro: {
    marginBottom: Spacing.lg,
    color: Brand.atrasados,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
  },
  botaoConfirmarSenha: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    width: Layout.inputWidth,
    height: Layout.buttonHeight,
    backgroundColor: Brand.azulPrincipal,
    borderRadius: Radius.md,
  },
  botaoDesabilitado: {
    opacity: 0.65,
  },
  imagemConfirmarSenha: {
    width: 18,
    height: 18,
    marginRight: Spacing.sm,
  },
  textoConfirmarSenha: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Brand.white,
  },
  botaoVoltarLogin: {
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
  imagemBotaoVoltarLogin: {
    width: 18,
    height: 18,
    marginRight: Spacing.xs,
  },
  textoBotaoVoltarLogin: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Brand.azulPrincipal,
  },
  viewBotaoVoltar: {
    width: Layout.cardWidth,
    height: 48,
    flexDirection: "row",
  },
});
