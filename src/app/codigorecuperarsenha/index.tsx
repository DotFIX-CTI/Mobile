import { useRouter } from "expo-router";
import React, { useRef } from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function CodigoRecuperarSenha() {
  const router = useRouter();
  const input2 = useRef<React.ElementRef<typeof TextInput>>(null);
  const input3 = useRef<React.ElementRef<typeof TextInput>>(null);
  const input4 = useRef<React.ElementRef<typeof TextInput>>(null);
  const input5 = useRef<React.ElementRef<typeof TextInput>>(null);
  const input6 = useRef<React.ElementRef<typeof TextInput>>(null);

  return (
    <ImageBackground
      style={estilos.main}
      source={require("@/assets/imgs/Fundo.png")}
    >
      <Image
        style={estilos.logo}
        source={require("@/assets/imgs/LogoÍcone.png")}
      />
      <Text style={estilos.titulo}>
        Insira o código de recuperação recebido
      </Text>
      <Text style={estilos.subtitulo}>
        O envio pode demorar até dois minutos, verifique a caixa de spam
      </Text>
      <View style={estilos.viewCodigo}>
        <Text style={estilos.label}>Código</Text>
        <View style={estilos.inputs}>
          <TextInput
            style={estilos.input}
            maxLength={1}
            keyboardType="numeric"
            onChangeText={(text) => {
              if (text.length === 1) {
                input2.current?.focus();
              }
            }}
          />
          <TextInput
            style={estilos.input}
            maxLength={1}
            keyboardType="numeric"
            ref={input2}
            onChangeText={(text) => {
              if (text.length === 1) {
                input3.current?.focus();
              }
            }}
          />
          <TextInput
            style={estilos.input}
            maxLength={1}
            keyboardType="numeric"
            ref={input3}
            onChangeText={(text) => {
              if (text.length === 1) {
                input4.current?.focus();
              }
            }}
          />
          <TextInput
            style={estilos.input}
            maxLength={1}
            keyboardType="numeric"
            ref={input4}
            onChangeText={(text) => {
              if (text.length === 1) {
                input5.current?.focus();
              }
            }}
          />
          <TextInput
            style={estilos.input}
            maxLength={1}
            keyboardType="numeric"
            ref={input5}
            onChangeText={(text) => {
              if (text.length === 1) {
                input6.current?.focus();
              }
            }}
          />
          <TextInput
            style={estilos.input}
            maxLength={1}
            keyboardType="numeric"
            ref={input6}
          />
        </View>
        <Pressable
          style={estilos.botaoValidar}
          onPress={() => router.push("/mudarsenha")}
        >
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
          onPress={() => router.push("/")}
        >
          <Image
            style={estilos.imagemBotaoVoltarLogin}
            source={require("@/assets/imgs/botaoSair.png")}
          />
          <Text style={estilos.textoBotaoVoltarLogin}>Voltar ao Login</Text>
        </Pressable>
        <Pressable style={estilos.botaoReenviarCodigo}>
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
    height: 151,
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
    fontWeight: "semibold",
    marginBottom: 7,
  },

  inputs: {
    width: 306,
    height: 39,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22,
  },

  input: {
    width: 39,
    height: 39,
    borderRadius: 7,
    borderWidth: 0.7,
    borderColor: "rgba(13, 38, 63, 0.15)",
    paddingBottom: 0,
    paddingTop: 0,
    paddingLeft: 15,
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
