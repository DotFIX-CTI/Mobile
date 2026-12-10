import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import {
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
import { solicitarCodigoRecuperacao } from "@/service/endpoints/autenticacao";
import Main from "@/utils/main";

type TextInputHandle = React.ComponentRef<typeof TextInput>;

const TAMANHO_CODIGO = 6;

export default function CodigoRecuperarSenha() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{
    email?: string;
  }>();

  const [digitos, setDigitos] = useState<string[]>(
    Array.from({ length: TAMANHO_CODIGO }, () => ""),
  );
  const [erro, setErro] = useState<string | null>(null);

  const inputs = useRef<(TextInputHandle | null)[]>([]);

  const codigo = useMemo(() => digitos.join(""), [digitos]);

  function atualizarDigito(indice: number, valor: string) {
    const apenasNumero = valor.replace(/\D/g, "");

    setErro(null);

    if (!apenasNumero) {
      setDigitos((atual) => {
        const proximo = [...atual];
        proximo[indice] = "";
        return proximo;
      });
      return;
    }

    setDigitos((atual) => {
      const proximo = [...atual];
      // Suporta colar o código completo em qualquer campo.
      apenasNumero
        .slice(0, TAMANHO_CODIGO - indice)
        .split("")
        .forEach((digito, offset) => {
          proximo[indice + offset] = digito;
        });
      return proximo;
    });

    const proximoIndice = indice + apenasNumero.length;
    if (proximoIndice < TAMANHO_CODIGO) {
      inputs.current[proximoIndice]?.focus();
    }
  }

  function validarCodigo() {
    if (!email) {
      setErro("Faça a recuperação novamente a partir da tela de e-mail.");
      return;
    }

    if (codigo.length !== TAMANHO_CODIGO) {
      setErro("Informe os 6 dígitos do código de recuperação.");
      return;
    }

    // A confirmação do código ocorre no Supabase junto com a troca da senha.
    router.push({
      pathname: "/mudarsenha",
      params: { email, codigo },
    });
  }

  async function reenviarCodigo() {
    if (!email) {
      Alert.alert("Reenviar código", "Volte e informe seu e-mail novamente.");
      return;
    }
    try {
      await solicitarCodigoRecuperacao(email);
      Alert.alert("Código enviado", "Verifique sua caixa de entrada e spam.");
    } catch (error) {
      Alert.alert("Não foi possível reenviar", getApiErrorMessage(error));
    }
  }

  return (
    <Main>
      <Image
        style={estilos.logo}
        source={require("@/assets/imgs/LogoIcone.png")}
      />
      <Text style={estilos.titulo}>
        Insira o código de recuperação recebido
      </Text>
      <Text style={estilos.subtitulo}>
        {email
          ? `Enviamos o código para ${email}. Verifique também a caixa de spam.`
          : "O envio pode demorar até dois minutos. Verifique também a caixa de spam."}
      </Text>
      <View style={estilos.viewCodigo}>
        <Text style={estilos.label}>Código</Text>
        <View style={estilos.inputs}>
          {digitos.map((digito, indice) => (
            <TextInput
              key={indice}
              ref={(elemento) => {
                inputs.current[indice] = elemento;
              }}
              style={estilos.input}
              maxLength={TAMANHO_CODIGO}
              keyboardType="numeric"
              value={digito}
              onChangeText={(text) => atualizarDigito(indice, text)}
              onKeyPress={({ nativeEvent }) => {
                if (
                  nativeEvent.key === "Backspace" &&
                  !digitos[indice] &&
                  indice > 0
                ) {
                  inputs.current[indice - 1]?.focus();
                }
              }}
              textAlign="center"
            />
          ))}
        </View>
        {erro ? <Text style={estilos.textoErro}>{erro}</Text> : null}
        <Pressable style={estilos.botaoValidar} onPress={validarCodigo}>
          <Image
            style={estilos.imagemBotaoValidar}
            source={require("@/assets/imgs/botaoValidar.png")}
          />
          <Text style={estilos.textoBotaoValidar}>Validar Código</Text>
        </Pressable>
      </View>
      <View style={estilos.viewBotoes}>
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
        <Pressable style={estilos.botaoReenviarCodigo} onPress={reenviarCodigo}>
          <Image
            style={estilos.imagemBotaoReenviarCodigo}
            source={require("@/assets/imgs/botaoMudarSenha.png")}
          />
          <Text style={estilos.textoBotaoReenviarCodigo}>Reenviar Código</Text>
        </Pressable>
      </View>
    </Main>
  );
}

const estilos = StyleSheet.create({
  main: {
    flex: 1,
    padding: Layout.authPadding,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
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
    textAlign: "center",
    marginBottom: Spacing.md,
  },

  subtitulo: {
    fontSize: FontSize.base,
    color: Brand.azulEscuro,
    opacity: 0.75,
    textAlign: "center",
    marginBottom: Spacing["6xl"],
    lineHeight: 20,
  },

  viewCodigo: {
    width: Layout.cardWidth,
    backgroundColor: Brand.white,
    borderRadius: Radius.lg,
    borderWidth: 0.3,
    borderColor: Brand.bordaForte,
    padding: Spacing["2xl"],
    justifyContent: "center",
    marginBottom: Spacing["4xl"],
    ...Shadows.soft,
  },

  label: {
    color: Brand.azulPrincipal,
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    marginBottom: Spacing.sm,
  },

  inputs: {
    width: Layout.inputWidth,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing["2xl"],
  },

  input: {
    width: 44,
    height: 48,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Brand.bordaSuave,
    paddingBottom: 0,
    paddingTop: 0,
    paddingHorizontal: 0,
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.semibold,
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

  botaoValidar: {
    width: Layout.inputWidth,
    height: Layout.buttonHeight,
    borderRadius: Radius.md,
    backgroundColor: Brand.azulPrincipal,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  imagemBotaoValidar: {
    width: 18,
    height: 18,
    marginRight: Spacing.sm,
  },

  textoBotaoValidar: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Brand.white,
  },

  viewBotoes: {
    width: Layout.cardWidth,
    height: 48,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  botaoVoltarLogin: {
    width: 148,
    height: 48,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Brand.azulPrincipal,
    flexDirection: "row",
    backgroundColor: Brand.white,
    alignItems: "center",
    justifyContent: "center",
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

  botaoReenviarCodigo: {
    width: 148,
    height: 48,
    flexDirection: "row",
    borderRadius: Radius.md,
    backgroundColor: Brand.azulPrincipal,
    alignItems: "center",
    justifyContent: "center",
  },

  imagemBotaoReenviarCodigo: {
    width: 18,
    height: 18,
    marginRight: Spacing.xs,
  },

  textoBotaoReenviarCodigo: {
    color: Brand.white,
    fontWeight: FontWeight.bold,
    fontSize: FontSize.base,
  },
});
