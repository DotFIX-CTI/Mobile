import { dados } from "@/@types/DadosLogin";
import { api } from "@/service/api";
import { auth } from "@/service/login";
import axios from "axios";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageBackground,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [tipoAcesso, setTipoAcesso] = useState<"colaborador" | "tecnico">(
    "colaborador",
  );
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function acessar() {
    if (carregando) return;

    const emailLimpo = email.trim();
    if (!emailLimpo || !senha) {
      const mensagem = "Preencha seu email e senha para continuar.";
      setErro(mensagem);
      if (Platform.OS !== "web") {
        Alert.alert("Campos obrigatórios", mensagem);
      }
      return;
    }

    setErro(null);
    setCarregando(true);

    try {
      const dado: dados = {
        email: emailLimpo,
        senha,
      };
      await auth(dado);
      router.replace("/(tabs)/agenda");
    } catch (error) {
      let mensagem = "Não foi possível realizar o login. Tente novamente.";

      if (axios.isAxiosError(error)) {
        if (error.response) {
          const status = error.response.status;
          const data = error.response.data;
          const apiMsg =
            typeof data === "string"
              ? data
              : (data?.message ?? data?.mensagem ?? data?.title);

          if (status === 400 || status === 401) {
            mensagem = apiMsg || "Email ou senha inválidos.";
          } else {
            mensagem = apiMsg || `Erro no servidor (${status}).`;
          }
        } else if (error.code === "ECONNABORTED") {
          mensagem = __DEV__
            ? `Tempo de conexão esgotado ao acessar ${api.defaults.baseURL}.`
            : "Tempo de conexão esgotado. Verifique se a API está ativa.";
        } else {
          mensagem = __DEV__
            ? `Não foi possível conectar ao servidor (${api.defaults.baseURL}). Detalhe: ${error.message}`
            : "Não foi possível conectar ao servidor. Verifique se a API está rodando e acessível.";
        }
      } else if (error instanceof Error && error.message) {
        mensagem = error.message;
      }

      setErro(mensagem);
      if (Platform.OS !== "web") {
        Alert.alert("Erro no login", mensagem);
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ImageBackground
      style={estilo.main}
      source={require("@/assets/imgs/Fundo.png")}
    >
      <Image
        style={estilo.logo}
        source={require("@/assets/imgs/LogoÍcone.png")}
      />
      <Text style={estilo.titulo}>Acesso ao Sistema</Text>
      <Text style={estilo.subtitulo}>
        Gestão Integrada de Campo e Agendamentos Técnicos CTI
      </Text>
      <View style={estilo.opcao}>
        <Pressable
          style={[
            estilo.opcaoBotao,
            tipoAcesso === "colaborador" && estilo.opcaoBotaoAtivo,
          ]}
          onPress={() => setTipoAcesso("colaborador")}
        >
          <Image
            style={estilo.imagemColaborador}
            source={require("@/assets/imgs/iconeOpcaoColaborador.png")}
          />
          <Text style={estilo.textoColaborador}>Colaborador / ADM</Text>
        </Pressable>
        <Pressable
          style={[
            estilo.opcaoBotao,
            tipoAcesso === "tecnico" && estilo.opcaoBotaoAtivo,
          ]}
          onPress={() => setTipoAcesso("tecnico")}
        >
          <Image
            style={estilo.imagemTecnico}
            source={require("@/assets/imgs/iconeOpcaoTecnico.png")}
          />
          <Text style={estilo.textoTecnico}>Técnico de Campo</Text>
        </Pressable>
      </View>
      <View style={estilo.login}>
        <View style={estilo.viewTextoInput}>
          <Text style={estilo.textoInput}>
            {tipoAcesso === "colaborador"
              ? "Email do Colaborador"
              : "Email do Técnico"}
          </Text>
        </View>
        <View style={estilo.inputContainer}>
          <Image
            style={estilo.imagemEmail}
            source={require("@/assets/imgs/arroba.png")}
          />
          <TextInput
            style={estilo.Input}
            placeholder="Digite seu email..."
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (erro) setErro(null);
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            editable={!carregando}
          />
        </View>
        <View style={estilo.viewTextoInput}>
          <Text style={estilo.textoInput}>Senha de Acesso</Text>
        </View>
        <View style={estilo.inputContainer}>
          <Image
            style={estilo.imagemSenha}
            source={require("@/assets/imgs/cadeado.png")}
          />
          <TextInput
            style={estilo.Input}
            placeholder="Digite sua senha..."
            value={senha}
            onChangeText={(text) => {
              setSenha(text);
              if (erro) setErro(null);
            }}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="password"
            textContentType="password"
            editable={!carregando}
            returnKeyType="done"
            onSubmitEditing={acessar}
          />
        </View>
        <View style={estilo.viewEsqueceuSenha}>
          <Pressable
            style={estilo.botaoEsqueceuSenha}
            onPress={() => router.push("/esqueciminhasenha")}
          >
            <Text style={estilo.textoEsqueceuSenha}>Esqueceu sua senha?</Text>
          </Pressable>
        </View>
        {erro ? <Text style={estilo.textoErro}>{erro}</Text> : null}
        <Pressable
          style={[estilo.botaoEntrar, carregando && estilo.botaoEntrarDesabilitado]}
          onPress={acessar}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#ffffff" size="small" />
          ) : (
            <>
              <Image
                style={estilo.imagemEntrar}
                source={require("@/assets/imgs/iconeBotaoEntrar.png")}
              />
              <Text style={estilo.textoEntrar}>Entrar no Sistema</Text>
            </>
          )}
        </Pressable>
        <View style={estilo.separacao}>
          <View style={estilo.linha} />
          <Text style={estilo.textoSeparacao}>Ou acesse com</Text>
          <View style={estilo.linha} />
        </View>
        <Pressable style={estilo.botaoGoogle} disabled={carregando}>
          <Image
            style={estilo.imagemGoogle}
            source={require("@/assets/imgs/iconeGoogle.png")}
          />
          <Text style={estilo.textoGoogle}>Google Workspace CTI</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

const estilo = StyleSheet.create({
  main: {
    flex: 1,
    padding: 29,
    backgroundColor: "#F8FAFB",
    alignItems: "center",
    justifyContent: "center",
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
    color: "#0D263F",
    marginBottom: 11,
  },

  subtitulo: {
    fontSize: 15,
    color: "#0D263F",
    opacity: 0.75,
    textAlign: "center",
    marginBottom: 20,
  },

  opcao: {
    width: 335,
    height: 43,
    backgroundColor: "#EBF2FF",
    flexDirection: "row",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },

  opcaoBotao: {
    width: 160,
    height: 29,
    borderRadius: 10,
    backgroundColor: "transparent",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  opcaoBotaoAtivo: {
    backgroundColor: "#FFFFFF",
  },

  imagemColaborador: {
    width: 17,
    height: 17,
  },

  textoColaborador: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#003F97",
  },

  imagemTecnico: {
    width: 17,
    height: 17,
  },

  textoTecnico: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#003F97",
  },

  login: {
    backgroundColor: "#FFFFFF",
    width: 335,
    minHeight: 348,
    justifyContent: "center",
    flexDirection: "column",
    borderRadius: 12,
    borderColor: "rgba(13, 38, 63, 0.25)",
    borderWidth: 0.3,
    paddingLeft: 14,
    paddingRight: 14,
    paddingTop: 22,
    boxShadow: "3px 3px 10px rgba(0, 63, 151, 0.1)",
  },

  viewTextoInput: {
    flexDirection: "row",
    width: 306,
    height: 14,
    marginBottom: 7,
  },

  textoInput: {
    fontSize: 11,
    fontWeight: "600",
    color: "#003F97",
  },

  inputContainer: {
    width: 306,
    height: 29,
    position: "relative",
    justifyContent: "center",
    marginBottom: 11,
  },

  Input: {
    width: 306,
    height: 29,
    borderWidth: 2,
    borderColor: "rgba(13, 38, 63, 0.15)",
    borderRadius: 7,
    fontSize: 10,
    paddingBottom: 0,
    paddingTop: 0,
    paddingLeft: 28,
    paddingRight: 8,
  },

  viewEsqueceuSenha: {
    width: 306,
    height: 15,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 24,
  },

  botaoEsqueceuSenha: {
    width: 107,
    height: 15,
    borderBottomWidth: 1,
    borderColor: "rgba(0, 63, 151, 1)",
    justifyContent: "center",
    alignItems: "center",
  },

  textoEsqueceuSenha: {
    fontSize: 10,
    fontWeight: "600",
    color: "rgba(0, 63, 151, 1)",
  },

  textoErro: {
    width: 306,
    fontSize: 11,
    color: "#DF2040",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 10,
  },

  botaoEntrar: {
    backgroundColor: "rgba(0, 63, 151, 1)",
    width: 306,
    height: 39,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginBottom: 14,
  },

  botaoEntrarDesabilitado: {
    opacity: 0.7,
  },

  imagemEntrar: {
    width: 17,
    height: 17,
    marginRight: 8,
  },

  textoEntrar: {
    fontSize: 13,
    color: "#ffffff",
  },

  separacao: {
    width: 306,
    height: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  linha: {
    width: 102,
    height: 2,
    backgroundColor: "rgba(13, 38, 63, 0.25)",
    borderRadius: 5,
  },

  textoSeparacao: {
    fontSize: 12,
    color: "rgba(13, 38, 63, 0.25)",
    marginLeft: 9,
    marginRight: 9,
  },

  botaoGoogle: {
    width: 306,
    height: 39,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "rgba(13, 38, 63, 0.25)",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginBottom: 21,
  },

  imagemGoogle: {
    width: 17,
    height: 17,
    marginRight: 8,
  },

  textoGoogle: {
    fontSize: 13,
    color: "#003F97",
    fontWeight: "600",
  },

  imagemEmail: {
    width: 14,
    height: 14,
    position: "absolute",
    left: 8,
    zIndex: 1,
  },

  imagemSenha: {
    width: 10,
    height: 14,
    position: "absolute",
    left: 9,
    zIndex: 1,
  },
});

