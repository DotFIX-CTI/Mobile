import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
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
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Brand } from "@/constants/theme";
import { resolveAssetUrl } from "@/service/assets";
import { getApiErrorMessage } from "@/service/api-error";
import { obterEquipe } from "@/service/endpoints/equipes";
import { atualizarFuncionario } from "@/service/endpoints/funcionarios";
import { listarTiposFuncionario } from "@/service/endpoints/catalogos";
import type {
  ApiImagem,
  Equipe,
  TipoFuncionario,
} from "@/types/dominio";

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
  const { usuario, atualizarUsuario } = useSession();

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
          usuario?.equipeID ? obterEquipe(usuario.equipeID) : Promise.resolve(null),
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

    setErro(null);
    setSalvando(true);

    try {
      const atualizado = await atualizarFuncionario(usuario.funcionarioID, {
        nome: nomeLimpo,
        email: emailLimpo,
        equipeID: usuario.equipeID,
        tipoFuncionarioID: tipoFuncionarioID
          ? Number(tipoFuncionarioID)
          : null,
        img: imagem,
        removerImagem: false,
      });

      await atualizarUsuario(atualizado);
      Alert.alert("Perfil atualizado", "Seus dados foram atualizados com sucesso.");
      router.back();
    } catch (error) {
      setErro(
        getApiErrorMessage(error, "Não foi possível salvar as alterações."),
      );
    } finally {
      setSalvando(false);
    }
  }

  const fotoUri =
    imagem?.uri ?? resolveAssetUrl(usuario?.imgUrl) ?? null;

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
            {fotoUri ? (
              <Image style={estilos.foto} source={{ uri: fotoUri }} />
            ) : (
              <Image
                style={estilos.foto}
                source={require("@/assets/imgs/Foto.png")}
              />
            )}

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
              <View style={estilos.select}>
                {carregando ? (
                  <ActivityIndicator color={Brand.azulPrincipal} size="small" />
                ) : (
                  <Picker
                    selectedValue={tipoFuncionarioID}
                    onValueChange={(value) => setTipoFuncionarioID(String(value))}
                    enabled={!salvando}
                  >
                    {tipos.map((tipo) => (
                      <Picker.Item
                        key={tipo.tipoFuncionarioID}
                        label={tipo.nomeTipo}
                        value={String(tipo.tipoFuncionarioID)}
                      />
                    ))}
                  </Picker>
                )}
              </View>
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
            style={[estilos.BotaoSalvarAlteracao, salvando && estilos.botaoDesabilitado]}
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
                  Salvar alterações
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
    paddingBottom: 32,
  },
  nome: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#FFFFFF",
    position: "absolute",
    top: 150,
  },
  email: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    position: "absolute",
    top: 180,
  },
  foto: {
    width: 145,
    height: 145,
    borderRadius: 7,
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    position: "absolute",
    top: -70,
    backgroundColor: "#E6EBF5",
  },
  botaoMudarFoto: {
    backgroundColor: "#003F97",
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
    width: 335,
    minHeight: 280,
    borderRadius: 10,
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "center",
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    marginTop: 170,
    backgroundColor: "#FFFF",
    padding: 14,
    paddingTop: 90,
  },
  tituloMudarDados: {
    fontSize: 23,
    fontWeight: "bold",
    marginBottom: 18,
  },
  ViewInput: {
    width: 306,
    minHeight: 57,
    flexDirection: "column",
    justifyContent: "flex-start",
    marginBottom: 6,
  },
  label: {
    color: "#003F97",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 7,
    marginLeft: 2,
  },
  input: {
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    borderRadius: 7,
    width: 306,
    height: 29,
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 8,
    color: Brand.azulEscuro,
  },
  select: {
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    borderRadius: 7,
    width: 306,
    height: 40,
    justifyContent: "center",
  },
  viewEquipe: {
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    borderRadius: 7,
    width: 335,
    minHeight: 100,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 20,
    paddingVertical: 10,
  },
  iconeEquipe: {
    width: 72,
    height: 72,
    borderRadius: 14,
    backgroundColor: "#003D9B",
    alignItems: "center",
    justifyContent: "center",
  },
  textoIconeEquipe: {
    fontSize: 29,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  viewTextoEquipe: {
    width: 170,
    minHeight: 50,
    flexDirection: "column",
    marginLeft: 20,
  },
  textoTituloEquipe: {
    fontSize: 17,
    fontWeight: "600",
    color: "rgba(13, 38, 63, 1)",
  },
  viewLocalizacao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  iconeLocalizacao: {
    width: 17,
    height: 17,
    marginRight: 5,
  },
  textoLocalizacao: {
    flex: 1,
    fontSize: 10,
    color: "rgba(13, 38, 63, 1)",
    opacity: 0.75,
  },
  erroTexto: {
    width: 306,
    marginTop: 14,
    color: Brand.atrasados,
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
  },
  BotaoSalvarAlteracao: {
    width: 306,
    height: 39,
    borderRadius: 7,
    backgroundColor: "rgba(0, 63, 151, 1)",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginTop: 20,
  },
  botaoDesabilitado: {
    opacity: 0.65,
  },
  iconeBotaoSalvarAlteracao: {
    width: 17,
    height: 17,
    marginRight: 5,
  },
  textoBotaoSalvarAlteracao: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
});
