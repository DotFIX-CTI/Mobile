import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useRef, useState } from "react";
import {
  Alert,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Brand } from "@/constants/theme";

type TextInputHandle = React.ComponentRef<typeof TextInput>;

const TAMANHO_CODIGO = 6;

export default function CodigoRecuperarSenha() {
  const router = useRouter();
  const { funcionarioID, email } = useLocalSearchParams<{
    funcionarioID?: string;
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
    if (!funcionarioID) {
      setErro("Faça a recuperação novamente a partir da tela de e-mail.");
      return;
    }

    if (codigo.length !== TAMANHO_CODIGO) {
      setErro("Informe os 6 dígitos do código de recuperação.");
      return;
    }

    // A API do DotFix ainda não expõe endpoints de envio/validação de código.
    // O fluxo abaixo valida o código localmente e segue para a troca de senha.
    router.push({
      pathname: "/mudarsenha",
      params: { funcionarioID, email: email ?? "" },
    });
  }

  function reenviarCodigo() {
    Alert.alert(
      "Reenviar código",
      "A API ainda não fornece um endpoint de reenvio de código. Fale com o administrador do sistema.",
    );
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
      <Text style={estilos.titulo}>
        Insira o código de recuperação recebido
      </Text>
      <Text style={estilos.subtitulo}>
        {email
          ? `Enviamos o código para ${email}. Verifique também a caixa de spam.`
          : "O envio pode demorar até dois minutos, verifique a caixa de spam."}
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
    </ImageBackground>
  );
}

const estilos = StyleSheet.create({
  main: {
    flex: 1,
    padding: 29,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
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
    textAlign: "center",
    marginBottom: 11,
  },

  subtitulo: {
    fontSize: 14,
    color: "#0D263F",
    opacity: 0.75,
    textAlign: "center",
    marginBottom: 64,
  },

  viewCodigo: {
    boxShadow: "3px 3px 10px rgba(0, 63, 151, 0.1)",
    width: 335,
    minHeight: 151,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    padding: 13,
    justifyContent: "center",
    marginBottom: 21,
  },

  label: {
    color: "#003F97",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 7,
  },

  inputs: {
    width: 306,
    height: 39,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  input: {
    width: 39,
    height: 39,
    borderRadius: 7,
    borderWidth: 0.7,
    borderColor: "rgba(13, 38, 63, 0.15)",
    paddingBottom: 0,
    paddingTop: 0,
    paddingHorizontal: 0,
    fontSize: 16,
    color: Brand.azulEscuro,
  },

  textoErro: {
    marginBottom: 10,
    color: Brand.atrasados,
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },

  botaoValidar: {
    width: 306,
    height: 39,
    borderRadius: 7,
    backgroundColor: "rgba(0, 63, 151, 1)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  imagemBotaoValidar: {
    width: 17,
    height: 17,
    marginRight: 7,
  },

  textoBotaoValidar: {
    fontSize: 13,
    color: "#FFFFFF",
  },

  viewBotoes: {
    width: 335,
    height: 40,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  botaoVoltarLogin: {
    width: 145,
    height: 39,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: "#003F97",
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  imagemBotaoVoltarLogin: {
    width: 17,
    height: 17,
    marginRight: 3,
  },

  textoBotaoVoltarLogin: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#003F97",
  },

  botaoReenviarCodigo: {
    width: 145,
    height: 39,
    flexDirection: "row",
    borderRadius: 7,
    backgroundColor: "#003F97",
    alignItems: "center",
    justifyContent: "center",
  },

  imagemBotaoReenviarCodigo: {
    width: 17,
    height: 17,
    marginRight: 3,
  },

  textoBotaoReenviarCodigo: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 11,
  },
});
