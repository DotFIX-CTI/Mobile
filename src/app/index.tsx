import { useSession } from "@/auth/session";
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
import Main from "@/utils/main";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Login() {
  const router = useRouter();
  const { entrar, entrarComGoogle } = useSession();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [tipoAcesso, setTipoAcesso] = useState<"colaborador" | "tecnico">(
    "colaborador",
  );
  const [carregando, setCarregando] = useState(false);
  const [carregandoGoogle, setCarregandoGoogle] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const bloqueado = carregando || carregandoGoogle;

  async function acessar() {
    if (bloqueado) return;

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
      await entrar({ email: emailLimpo, senha });
      router.replace("/(tabs)/agenda");
    } catch (error) {
      const mensagem = getApiErrorMessage(
        error,
        "Não foi possível realizar o login. Tente novamente.",
      );

      setErro(mensagem);
      if (Platform.OS !== "web") {
        Alert.alert("Erro no login", mensagem);
      }
    } finally {
      setCarregando(false);
    }
  }

  async function acessarComGoogle() {
    if (bloqueado) return;

    setErro(null);
    setCarregandoGoogle(true);

    try {
      const autenticado = await entrarComGoogle();
      if (autenticado) {
        router.replace("/(tabs)/agenda");
      }
    } catch (error) {
      const mensagem =
        error instanceof Error && error.message
          ? error.message
          : "Não foi possível entrar com o Google Workspace. Tente novamente.";

      setErro(mensagem);
      if (Platform.OS !== "web") {
        Alert.alert("Erro no login Google", mensagem);
      }
    } finally {
      setCarregandoGoogle(false);
    }
  }

  return (
    <Main background>
      <Image
        style={estilo.logo}
        source={require("@/assets/imgs/LogoIcone.png")}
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
          disabled={bloqueado}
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
          disabled={bloqueado}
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
            editable={!bloqueado}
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
            editable={!bloqueado}
            returnKeyType="done"
            onSubmitEditing={acessar}
          />
        </View>
        <View style={estilo.viewEsqueceuSenha}>
          <Pressable
            style={estilo.botaoEsqueceuSenha}
            onPress={() => router.push("/esqueciminhasenha")}
            disabled={bloqueado}
          >
            <Text style={estilo.textoEsqueceuSenha}>Esqueceu sua senha?</Text>
          </Pressable>
        </View>
        {erro ? <Text style={estilo.textoErro}>{erro}</Text> : null}
        <Pressable
          style={[
            estilo.botaoEntrar,
            bloqueado && estilo.botaoEntrarDesabilitado,
          ]}
          onPress={acessar}
          disabled={bloqueado}
        >
          {carregando ? (
            <ActivityIndicator color={Brand.white} size="small" />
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
        <Pressable
          style={[
            estilo.botaoGoogle,
            bloqueado && estilo.botaoEntrarDesabilitado,
          ]}
          disabled={bloqueado}
          onPress={acessarComGoogle}
        >
          {carregandoGoogle ? (
            <ActivityIndicator color={Brand.azulPrincipal} size="small" />
          ) : (
            <>
              <Image
                style={estilo.imagemGoogle}
                source={require("@/assets/imgs/iconeGoogle.png")}
              />
              <Text style={estilo.textoGoogle}>Google Workspace CTI</Text>
            </>
          )}
        </Pressable>
      </View>
    </Main>
  );
}

const estilo = StyleSheet.create({
  main: {
    flex: 1,
    padding: Layout.authPadding,
    backgroundColor: Brand.background,
    alignItems: "center",
    justifyContent: "center",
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
    color: Brand.azulEscuro,
    opacity: 0.75,
    textAlign: "center",
    marginBottom: Spacing["4xl"],
  },

  opcao: {
    width: Layout.cardWidth,
    height: 43,
    backgroundColor: Brand.fundoAzulado,
    flexDirection: "row",
    borderRadius: Radius.xl,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing["6xl"],
  },

  opcaoBotao: {
    width: 160,
    height: 29,
    borderRadius: Radius.md,
    backgroundColor: Brand.transparent,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
  },

  opcaoBotaoAtivo: {
    backgroundColor: Brand.white,
  },

  imagemColaborador: {
    width: 17,
    height: 17,
  },

  textoColaborador: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Brand.azulPrincipal,
  },

  imagemTecnico: {
    width: 17,
    height: 17,
  },

  textoTecnico: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Brand.azulPrincipal,
  },

  login: {
    backgroundColor: Brand.white,
    width: Layout.cardWidth,
    minHeight: 348,
    justifyContent: "center",
    flexDirection: "column",
    borderRadius: Radius.lg,
    borderColor: Brand.bordaForte,
    borderWidth: 0.3,
    paddingLeft: Spacing["2xl"],
    paddingRight: Spacing["2xl"],
    paddingTop: Spacing["4xl"],
    ...Shadows.soft,
  },

  viewTextoInput: {
    flexDirection: "row",
    width: Layout.inputWidth,
    height: 14,
    marginBottom: Spacing.sm,
  },

  textoInput: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Brand.azulPrincipal,
  },

  inputContainer: {
    width: Layout.inputWidth,
    height: 29,
    position: "relative",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },

  Input: {
    width: Layout.inputWidth,
    height: 29,
    borderWidth: 2,
    borderColor: Brand.bordaSuave,
    borderRadius: Radius.sm,
    fontSize: FontSize.xxs,
    paddingBottom: 0,
    paddingTop: 0,
    paddingLeft: 28,
    paddingRight: Spacing.md,
  },

  viewEsqueceuSenha: {
    width: Layout.inputWidth,
    height: 15,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: Spacing["5xl"],
  },

  botaoEsqueceuSenha: {
    width: 107,
    height: 15,
    borderBottomWidth: 1,
    borderColor: Brand.azulPrincipal,
    justifyContent: "center",
    alignItems: "center",
  },

  textoEsqueceuSenha: {
    fontSize: FontSize.xxs,
    fontWeight: FontWeight.semibold,
    color: Brand.azulPrincipal,
  },

  textoErro: {
    width: Layout.inputWidth,
    fontSize: FontSize.xs,
    color: Brand.atrasados,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },

  botaoEntrar: {
    backgroundColor: Brand.azulPrincipal,
    width: Layout.inputWidth,
    height: 39,
    borderRadius: Radius.sm,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginBottom: Spacing["2xl"],
  },

  botaoEntrarDesabilitado: {
    opacity: 0.7,
  },

  imagemEntrar: {
    width: 17,
    height: 17,
    marginRight: Spacing.md,
  },

  textoEntrar: {
    fontSize: FontSize.md,
    color: Brand.white,
  },

  separacao: {
    width: Layout.inputWidth,
    height: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing["2xl"],
  },

  linha: {
    width: 102,
    height: 2,
    backgroundColor: Brand.bordaForte,
    borderRadius: Radius.xs,
  },

  textoSeparacao: {
    fontSize: FontSize.sm,
    color: Brand.bordaForte,
    marginLeft: Spacing.md,
    marginRight: Spacing.md,
  },

  botaoGoogle: {
    width: Layout.inputWidth,
    height: 39,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Brand.bordaForte,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginBottom: Spacing["4xl"],
  },

  imagemGoogle: {
    width: 17,
    height: 17,
    marginRight: Spacing.md,
  },

  textoGoogle: {
    fontSize: FontSize.md,
    color: Brand.azulPrincipal,
    fontWeight: FontWeight.semibold,
  },

  imagemEmail: {
    width: 14,
    height: 14,
    position: "absolute",
    left: Spacing.md,
    zIndex: 1,
  },

  imagemSenha: {
    width: 10,
    height: 14,
    position: "absolute",
    left: Spacing.md,
    zIndex: 1,
  },
});
