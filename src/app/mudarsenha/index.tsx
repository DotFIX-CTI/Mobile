import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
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
import { getApiErrorMessage } from "@/service/api-error";
import { atualizarSenha } from "@/service/endpoints/funcionarios";

export default function MudarSenha() {
  const router = useRouter();
  const { funcionarioID } = useLocalSearchParams<{ funcionarioID?: string }>();

  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function confirmar() {
    if (salvando) return;

    if (!funcionarioID) {
      setErro("Faça a recuperação novamente a partir da tela de e-mail.");
      return;
    }

    if (novaSenha.length < 8) {
      setErro("A senha deve ter ao menos 8 caracteres.");
      return;
    }

    if (!/\d/.test(novaSenha) || !/[^A-Za-z0-9]/.test(novaSenha)) {
      setErro("A senha deve conter ao menos um número e um símbolo (!,@,#...).");
      return;
    }

    if (novaSenha !== confirmarSenha) {
      setErro("As senhas não conferem.");
      return;
    }

    setErro(null);
    setSalvando(true);

    try {
      await atualizarSenha(Number(funcionarioID), { senha: novaSenha });
      Alert.alert(
        "Senha atualizada",
        "Sua senha foi alterada com sucesso. Entre novamente.",
      );
      router.replace("/");
    } catch (error) {
      setErro(
        getApiErrorMessage(error, "Não foi possível alterar a senha."),
      );
    } finally {
      setSalvando(false);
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
      <Text style={estilos.titulo}>Crie sua nova senha</Text>
      <Text style={estilos.subtitulo}>
        Sua senha deve ter ao menos 8 dígitos e pelo menos um símbolo (!,@,#...)
        e um número (1,2,3...)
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
          style={[estilos.botaoConfirmarSenha, salvando && estilos.botaoDesabilitado]}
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
    </ImageBackground>
  );
}

const estilos = StyleSheet.create({
  main: {
    flex: 1,
    padding: 29,
    justifyContent: "center",
    alignItems: "center",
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
    marginBottom: 11,
    color: "rgba(13, 38, 63, 1)",
  },
  subtitulo: {
    fontSize: 14,
    marginBottom: 74,
    textAlign: "center",
    color: "#0D263F",
    opacity: 0.75,
  },
  view: {
    backgroundColor: "#FFFFFF",
    width: 335,
    minHeight: 207,
    padding: 14,
    boxShadow: "3px 3px 10px rgba(0, 63, 151, 0.1)",
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    flexDirection: "column",
    borderRadius: 12,
    marginBottom: 21,
  },
  labelNovaSenha: {
    color: "#003F97",
    fontWeight: "600",
    fontSize: 11,
    marginBottom: 7,
  },
  inputNovaSenha: {
    borderColor: "rgba(13, 38, 63, 0.15)",
    borderWidth: 0.7,
    borderRadius: 7,
    paddingBottom: 0,
    paddingTop: 0,
    paddingLeft: 25,
    fontSize: 10,
    width: 306,
    height: 29,
    marginBottom: 14,
    color: Brand.azulEscuro,
  },
  labelConfirmar: {
    color: "#003F97",
    fontWeight: "600",
    fontSize: 11,
    marginBottom: 7,
  },
  inputConfirmar: {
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
    color: Brand.azulEscuro,
  },
  textoErro: {
    marginBottom: 10,
    color: Brand.atrasados,
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  botaoConfirmarSenha: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    width: 306,
    height: 39,
    backgroundColor: "#003F97",
    borderRadius: 7,
  },
  botaoDesabilitado: {
    opacity: 0.65,
  },
  imagemConfirmarSenha: {
    width: 17,
    height: 17,
    marginRight: 7,
  },
  textoConfirmarSenha: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  botaoVoltarLogin: {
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
  viewBotaoVoltar: {
    width: 335,
    height: 40,
    flexDirection: "row",
  },
});
