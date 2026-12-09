import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useSession } from "@/auth/session";
import Avatar from "@/components/Avatar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Select from "@/components/Select";
import {
  Brand,
  FontSize,
  FontWeight,
  Layout,
  Radius,
  Spacing,
} from "@/constants/theme";
import { getApiErrorMessage } from "@/service/api-error";
import { resolveAssetUrl } from "@/service/assets";
import { listarTiposFuncionario } from "@/service/endpoints/catalogos";
import { obterEquipe } from "@/service/endpoints/equipes";
import { atualizarFuncionario } from "@/service/endpoints/funcionarios";
import type { ApiImagem, Equipe, TipoFuncionario } from "@/types/dominio";
import React from "react";

const FOOTER_STATE_EQUIPE = {
  index: 1,
  routes: [
    { key: "agenda", name: "agenda" },
    { key: "perfil", name: "perfil" },
    { key: "localizacao", name: "localizacao" },
  ],
};

export default function EditarPerfil() {
  const router = useRouter();
  const { usuario, atualizarUsuario, sair } = useSession();

  const [nome, setNome] = useState(usuario?.nome ?? "");
  const [email, setEmail] = useState(usuario?.email ?? "");
  const [tipoFuncionarioID, setTipoFuncionarioID] = useState(
    usuario?.tipoFuncionario
      ? String(usuario.tipoFuncionario.tipoFuncionarioID)
      : "",
  );
  const [tipos, setTipos] = useState<TipoFuncionario[]>([]);
  const [equipe, setEquipe] = useState<Equipe | null>(null);
  const [imagem, setImagem] = useState<ApiImagem | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;

    void (async () => {
      try {
        const [listaTipos, dadosEquipe] = await Promise.all([
          listarTiposFuncionario(),
          usuario?.equipeID
            ? obterEquipe(usuario.equipeID)
            : Promise.resolve(null),
        ]);

        if (!ativo) return;
        setTipos(listaTipos);
        setEquipe(dadosEquipe);
      } catch (error) {
        if (ativo) {
          setErro(
            getApiErrorMessage(
              error,
              "Não foi possível carregar os dados do perfil.",
            ),
          );
        }
      } finally {
        if (ativo) setCarregando(false);
      }
    })();

    return () => {
      ativo = false;
    };
  }, [usuario?.equipeID]);

  async function escolherFoto() {
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissao.granted) {
      Alert.alert(
        "Permissão necessária",
        "Autorize o acesso às fotos para trocar a imagem do perfil.",
      );
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (resultado.canceled || resultado.assets.length === 0) return;

    const arquivo = resultado.assets[0];
    setImagem({
      uri: arquivo.uri,
      name: arquivo.fileName ?? `funcionario-${usuario?.funcionarioID}.jpg`,
      type: arquivo.mimeType ?? "image/jpeg",
    });
  }

  async function salvar() {
    if (!usuario || salvando) return;

    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim();

    if (!nomeLimpo || !emailLimpo) {
      setErro("Preencha o nome e o e-mail para salvar.");
      return;
    }

    if (!emailLimpo.includes("@")) {
      setErro("Informe um e-mail válido.");
      return;
    }

    const especialidadeOriginal =
      usuario.tipoFuncionario?.tipoFuncionarioID ?? null;
    const especialidadeNova = tipoFuncionarioID
      ? Number(tipoFuncionarioID)
      : null;
    const especialidadeMudou = especialidadeNova !== especialidadeOriginal;

    setErro(null);
    setSalvando(true);

    try {
      const atualizado = await atualizarFuncionario(usuario.funcionarioID, {
        nome: nomeLimpo,
        email: emailLimpo,
        equipeID: usuario.equipeID,
        tipoFuncionarioID: tipoFuncionarioID ? Number(tipoFuncionarioID) : null,
        img: imagem,
        removerImagem: false,
      });

      // Trocar a especialidade troca as permissões do usuário. Por segurança,
      // encerra a sessão para que ele entre novamente já com o novo perfil.
      if (especialidadeMudou) {
        await sair();
        Alert.alert(
          "Especialidade alterada",
          "Sua especialidade foi atualizada. Entre novamente com sua conta.",
        );
        return;
      }

      await atualizarUsuario(atualizado);
      Alert.alert(
        "Perfil atualizado",
        "Seus dados foram atualizados com sucesso.",
      );
      router.back();
    } catch (error) {
      setErro(
        getApiErrorMessage(error, "Não foi possível salvar as alterações."),
      );
    } finally {
      setSalvando(false);
    }
  }

  const fotoUri = imagem?.uri ?? resolveAssetUrl(usuario?.imgUrl) ?? null;

  return (
    <View style={estilos.container}>
      <Header />

      <ImageBackground
        style={estilos.main}
        source={require("@/assets/imgs/FundoMobile.png")}
      >
        <ScrollView
          contentContainerStyle={estilos.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={estilos.nome}>{usuario?.nome ?? "Funcionário"}</Text>
          <Text style={estilos.email}>{usuario?.email ?? ""}</Text>

          <View style={estilos.viewMudarDados}>
            <Avatar
              nome={nome || usuario?.nome}
              foto={fotoUri}
              size={145}
              style={estilos.foto}
            />

            <Pressable
              style={estilos.botaoMudarFoto}
              onPress={() => void escolherFoto()}
              disabled={salvando}
              accessibilityRole="button"
              accessibilityLabel="Trocar foto do perfil"
            >
              <Image
                style={estilos.iconeMudarFoto}
                source={require("@/assets/imgs/TrocarFoto.png")}
              />
            </Pressable>

            <Text style={estilos.tituloMudarDados}>Editar Perfil</Text>

            <View style={estilos.ViewInput}>
              <Text style={estilos.label}>Nome do funcionário</Text>
              <TextInput
                style={estilos.input}
                value={nome}
                onChangeText={(text) => {
                  setNome(text);
                  if (erro) setErro(null);
                }}
                placeholder="Digite seu nome..."
                placeholderTextColor={Brand.cinza}
                editable={!salvando}
              />
            </View>

            <View style={estilos.ViewInput}>
              <Text style={estilos.label}>E-mail</Text>
              <TextInput
                style={estilos.input}
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (erro) setErro(null);
                }}
                placeholder="Digite seu e-mail..."
                placeholderTextColor={Brand.cinza}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                editable={!salvando}
              />
            </View>

            <View style={estilos.ViewInput}>
              <Text style={estilos.label}>Especialidade</Text>
              <Select
                value={tipoFuncionarioID}
                onChange={(value) => setTipoFuncionarioID(value)}
                options={tipos.map((tipo) => ({
                  label: tipo.nomeTipo,
                  value: String(tipo.tipoFuncionarioID),
                }))}
                placeholder="Selecione a especialidade"
                disabled={salvando}
                loading={carregando}
                accessibilityLabel="Especialidade"
              />
            </View>
          </View>

          <View style={estilos.viewEquipe}>
            <View style={estilos.iconeEquipe}>
              <Text style={estilos.textoIconeEquipe}>
                {(equipe?.nomeEquipe ?? usuario?.equipe?.nomeEquipe ?? "EQ")
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((parte) => parte.charAt(0).toUpperCase())
                  .join("")}
              </Text>
            </View>
            <View style={estilos.viewTextoEquipe}>
              <Text style={estilos.textoTituloEquipe}>
                {equipe?.nomeEquipe ??
                  usuario?.equipe?.nomeEquipe ??
                  "Sem equipe"}
              </Text>
              <View style={estilos.viewLocalizacao}>
                <Image
                  style={estilos.iconeLocalizacao}
                  source={require("@/assets/imgs/Mapa.png")}
                />
                <Text style={estilos.textoLocalizacao} numberOfLines={2}>
                  {equipe?.enderecoAtual?.trim() || "Endereço não informado"}
                </Text>
              </View>
            </View>
          </View>

          {erro ? <Text style={estilos.erroTexto}>{erro}</Text> : null}

          <Pressable
            style={[
              estilos.BotaoSalvarAlteracao,
              salvando && estilos.botaoDesabilitado,
            ]}
            onPress={() => void salvar()}
            disabled={salvando}
          >
            {salvando ? (
              <ActivityIndicator color={Brand.white} size="small" />
            ) : (
              <>
                <Image
                  style={estilos.iconeBotaoSalvarAlteracao}
                  source={require("@/assets/imgs/SalvarAlteracao.png")}
                />
                <Text style={estilos.textoBotaoSalvarAlteracao}>
                  Salvar alteração
                </Text>
              </>
            )}
          </Pressable>
        </ScrollView>
      </ImageBackground>

      <Footer state={FOOTER_STATE_EQUIPE} />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
  },
  main: {
    flex: 1,
  },
  scrollContent: {
    alignItems: "center",
    paddingBottom: Spacing["6xl"],
  },
  nome: {
    fontSize: FontSize["5xl"],
    fontWeight: FontWeight.bold,
    color: Brand.white,
    position: "absolute",
    top: 150,
  },
  email: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Brand.white,
    position: "absolute",
    top: 180,
  },
  foto: {
    borderWidth: 0.3,
    borderColor: Brand.bordaForte,
    position: "absolute",
    top: -70,
  },
  botaoMudarFoto: {
    backgroundColor: Brand.azulPrincipal,
    width: 50,
    height: 50,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: 45,
    left: 205,
  },
  iconeMudarFoto: {
    width: 23,
    height: 23,
  },
  viewMudarDados: {
    width: Layout.cardWidth,
    minHeight: 280,
    borderRadius: Radius.md,
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "center",
    borderWidth: 0.3,
    borderColor: Brand.bordaForte,
    marginTop: 170,
    backgroundColor: Brand.white,
    padding: Spacing["2xl"],
    paddingTop: 90,
  },
  tituloMudarDados: {
    fontSize: FontSize["4xl"],
    fontWeight: FontWeight.bold,
    marginBottom: Spacing["4xl"],
  },
  ViewInput: {
    width: Layout.inputWidth,
    minHeight: 80,
    flexDirection: "column",
    justifyContent: "flex-start",
    marginBottom: Spacing.sm,
  },
  label: {
    color: Brand.azulPrincipal,
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xxs,
  },
  input: {
    borderWidth: 1,
    borderColor: Brand.bordaForte,
    borderRadius: Radius.md,
    width: Layout.inputWidth,
    height: Layout.inputHeight,
    paddingTop: 0,
    paddingBottom: 0,
    paddingHorizontal: Spacing.xl,
    fontSize: FontSize.base,
    color: Brand.azulEscuro,
    backgroundColor: Brand.white,
  },
  viewEquipe: {
    borderWidth: 0.3,
    borderColor: Brand.bordaForte,
    borderRadius: Radius.sm,
    width: Layout.cardWidth,
    minHeight: 100,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: Spacing["4xl"],
    paddingVertical: Spacing.lg,
  },
  iconeEquipe: {
    width: 72,
    height: 72,
    borderRadius: Radius.xl,
    backgroundColor: Brand.azulPrincipal,
    alignItems: "center",
    justifyContent: "center",
  },
  textoIconeEquipe: {
    fontSize: FontSize["7xl"],
    fontWeight: FontWeight.semibold,
    color: Brand.white,
  },
  viewTextoEquipe: {
    width: 170,
    minHeight: 50,
    flexDirection: "column",
    marginLeft: Spacing["4xl"],
  },
  textoTituloEquipe: {
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.semibold,
    color: Brand.azulEscuro,
  },
  viewLocalizacao: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  iconeLocalizacao: {
    width: 17,
    height: 17,
    marginRight: Spacing.xs,
  },
  textoLocalizacao: {
    flex: 1,
    fontSize: FontSize.xxs,
    color: Brand.azulEscuro,
    opacity: 0.75,
  },
  erroTexto: {
    width: Layout.inputWidth,
    marginTop: Spacing["2xl"],
    color: Brand.atrasados,
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
  },
  BotaoSalvarAlteracao: {
    width: Layout.inputWidth,
    height: Layout.buttonHeight,
    borderRadius: Radius.md,
    backgroundColor: Brand.azulPrincipal,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginTop: Spacing["4xl"],
  },
  botaoDesabilitado: {
    opacity: 0.65,
  },
  iconeBotaoSalvarAlteracao: {
    width: 20,
    height: 20,
    marginRight: Spacing.sm,
  },
  textoBotaoSalvarAlteracao: {
    color: Brand.white,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.semibold,
  },
});
