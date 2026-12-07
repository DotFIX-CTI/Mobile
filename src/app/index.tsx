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
  const { entrar, entrarComGoogle, sair } = useSession();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [tipoAcesso, setTipoAcesso] = useState<"colaborador" | "tecnico">(
    "colaborador",
  );
  const [carregando, setCarregando] = useState(false);
  const [carregandoGoogle, setCarregandoGoogle] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const bloqueado = carregando || carregandoGoogle;

  function normalizarTipo(value: string | null | undefined) {
    return (value ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function tipoCompativel(tipoNome: string | null | undefined) {
    const tipo = normalizarTipo(tipoNome);
    if (!tipo) return false;

    if (tipoAcesso === "tecnico") {
      return tipo.includes("tecnico") || tipo.includes("campo");
    }

    return (
      tipo.includes("colaborador") ||
      tipo.includes("adm") ||
      tipo.includes("admin") ||
      tipo.includes("gestor")
    );
  }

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
      const usuario = await entrar({ email: emailLimpo, senha });
      const nomeTipo = usuario?.tipoFuncionario?.nomeTipo;

      if (nomeTipo && !tipoCompativel(nomeTipo)) {
        await sair();
        const mensagem =
          tipoAcesso === "tecnico"
            ? "Este usuário não é um técnico de campo. Selecione o tipo de acesso correto."
            : "Este usuário não é colaborador/ADM. Selecione o tipo de acesso correto.";
        setErro(mensagem);
        if (Platform.OS !== "web") {
          Alert.alert("Tipo de acesso incorreto", mensagem);
        }
        return;
      }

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
      const usuario = await entrarComGoogle();
      if (usuario) {
        const nomeTipo = usuario.tipoFuncionario?.nomeTipo;
        if (nomeTipo && !tipoCompativel(nomeTipo)) {
          await sair();
          const mensagem =
            tipoAcesso === "tecnico"
              ? "Este usuário não é um técnico de campo. Selecione o tipo de acesso correto."
              : "Este usuário não é colaborador/ADM. Selecione o tipo de acesso correto.";
          setErro(mensagem);
          if (Platform.OS !== "web") {
            Alert.alert("Tipo de acesso incorreto", mensagem);
          }
          return;
        }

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
        GestÃ£o Integrada de Campo e Agendamentos TÃ©cnicos CTI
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
          <Text style={estilo.textoTecnico}>TÃ©cnico de Campo</Text>
        </Pressable>
      </View>
      <View style={estilo.login}>
        <View style={estilo.viewTextoInput}>
          <Text style={estilo.textoInput}>
            {tipoAcesso === "colaborador"
<<<<<<< HEAD
              ? "Email do Colaborador"
              : "Email do TÃ©cnico"}
=======
              ? "E-mail do Colaborador"
              : "E-mail do Técnico"}
>>>>>>> e6d5f06 (feat:AcabouSoSubirParaMain)
          </Text>
        </View>
        <View style={estilo.inputContainer}>
          <Image
            style={estilo.imagemEmail}
            source={require("@/assets/imgs/arroba.png")}
          />
          <TextInput
            style={estilo.Input}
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
            placeholderTextColor={Brand.cinza}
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
    marginBottom: Spacing["4xl"],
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
    color: Brand.azulEscuro,
    opacity: 0.75,
    textAlign: "center",
    marginBottom: Spacing["4xl"],
    lineHeight: 20,
  },

  opcao: {
    width: Layout.cardWidth,
    height: 48,
    backgroundColor: Brand.fundoAzulado,
    flexDirection: "row",
    borderRadius: Radius.xl,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xs,
    marginBottom: Spacing["4xl"],
  },

  opcaoBotao: {
    flex: 1,
    height: 38,
    borderRadius: Radius.md,
    backgroundColor: Brand.transparent,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.sm,
  },

  opcaoBotaoAtivo: {
    backgroundColor: Brand.white,
  },

  imagemColaborador: {
    width: 18,
    height: 18,
  },

  textoColaborador: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Brand.azulPrincipal,
  },

  imagemTecnico: {
    width: 18,
    height: 18,
  },

  textoTecnico: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Brand.azulPrincipal,
  },

  login: {
    backgroundColor: Brand.white,
    width: Layout.cardWidth,
    justifyContent: "center",
    flexDirection: "column",
    borderRadius: Radius.lg,
    borderColor: Brand.bordaForte,
    borderWidth: 0.3,
    paddingLeft: Spacing["2xl"],
    paddingRight: Spacing["2xl"],
    paddingTop: Spacing["3xl"],
    paddingBottom: Spacing["2xl"],
    ...Shadows.soft,
  },

  viewTextoInput: {
    flexDirection: "row",
    width: Layout.inputWidth,
    marginBottom: Spacing.sm,
  },

  textoInput: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Brand.azulPrincipal,
  },

  inputContainer: {
    width: Layout.inputWidth,
    height: Layout.inputHeight,
    position: "relative",
    justifyContent: "center",
    marginBottom: Spacing.xl,
  },

  Input: {
    width: Layout.inputWidth,
    height: Layout.inputHeight,
    borderWidth: 1.5,
    borderColor: Brand.bordaSuave,
    borderRadius: Radius.md,
    fontSize: FontSize.base,
    color: Brand.azulEscuro,
    backgroundColor: Brand.white,
    paddingBottom: 0,
    paddingTop: 0,
    paddingLeft: 40,
    paddingRight: Spacing.xl,
  },

  viewEsqueceuSenha: {
    width: Layout.inputWidth,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },

  botaoEsqueceuSenha: {
    minHeight: 32,
    borderBottomWidth: 1,
    borderColor: Brand.azulPrincipal,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 2,
  },

  textoEsqueceuSenha: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Brand.azulPrincipal,
  },

  textoErro: {
    width: Layout.inputWidth,
    fontSize: FontSize.sm,
    color: Brand.atrasados,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },

  botaoEntrar: {
    backgroundColor: Brand.azulPrincipal,
    width: Layout.inputWidth,
    height: Layout.buttonHeight,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginBottom: Spacing["2xl"],
  },

  botaoEntrarDesabilitado: {
    opacity: 0.7,
  },

  imagemEntrar: {
    width: 18,
    height: 18,
    marginRight: Spacing.sm,
  },

  textoEntrar: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Brand.white,
  },

  separacao: {
    width: Layout.inputWidth,
    minHeight: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing["2xl"],
  },

  linha: {
    flex: 1,
    height: 1.5,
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
    height: Layout.buttonHeight,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Brand.bordaForte,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginBottom: Spacing.lg,
  },

  imagemGoogle: {
    width: 18,
    height: 18,
    marginRight: Spacing.sm,
  },

  textoGoogle: {
    fontSize: FontSize.lg,
    color: Brand.azulPrincipal,
    fontWeight: FontWeight.semibold,
  },

  imagemEmail: {
    width: 18,
    height: 18,
    position: "absolute",
    left: Spacing.xl,
    top: 15,
    zIndex: 1,
  },

  imagemSenha: {
    width: 14,
    height: 18,
    position: "absolute",
    left: Spacing.xl,
    top: 15,
    zIndex: 1,
  },
});



