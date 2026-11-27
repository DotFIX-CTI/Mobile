import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

const FOOTER_STATE_EQUIPE = {
  index: 1,
  routes: [
    { key: "agenda", name: "agenda" },
    { key: "perfil", name: "perfil" },
    { key: "localizacao", name: "localizacao" },
  ],
};

export default function EditarPerfil() {
  const [selectedEspecialidade, setSelectedEspecialidade] =
    useState<string>("Tecnico de Redes");
  const [nomeTecnico, setNomeTecnico] = useState<string>("");
  const router = useRouter();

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
          <Text style={estilos.nome}>Arthur</Text>
          <Text style={estilos.email}>arthur@aluno.senai.br</Text>

          <View style={estilos.viewMudarDados}>
            <Image
              style={estilos.foto}
              source={require("@/assets/imgs/Foto.png")}
            />
            <Pressable style={estilos.botaoMudarFoto}>
              <Image
                style={estilos.iconeMudarFoto}
                source={require("@/assets/imgs/TrocarFoto.png")}
              />
            </Pressable>

            <Text style={estilos.tituloMudarDados}>Editar Perfil</Text>

            <View style={estilos.ViewInput}>
              <Text style={estilos.label}>Nome do tecnico</Text>
              <TextInput
                style={estilos.input}
                value={nomeTecnico}
                onChangeText={setNomeTecnico}
              />
            </View>

            <View style={estilos.ViewInput}>
              <Text style={estilos.label}>Especialidade</Text>
              <View style={estilos.select}>
                <Picker
                  selectedValue={selectedEspecialidade}
                  onValueChange={(itemValue) =>
                    setSelectedEspecialidade(itemValue)
                  }
                >
                  <Picker.Item
                    label="Tecnico de Redes"
                    value="Tecnico de Redes"
                  />
                  <Picker.Item label="Instalador" value="Instalador" />
                </Picker>
              </View>
            </View>
          </View>

          <View style={estilos.viewEquipe}>
            <View style={estilos.iconeEquipe}>
              <Text style={estilos.textoIconeEquipe}>ER</Text>
            </View>
            <View style={estilos.viewTextoEquipe}>
              <Text style={estilos.textoTituloEquipe}>Equipe de Redes</Text>
              <View style={estilos.viewLocalizacao}>
                <Image
                  style={estilos.iconeLocalizacao}
                  source={require("@/assets/imgs/Mapa.png")}
                />
                <Text style={estilos.textoLocalizacao}>
                  Av. Paulista, 1000{"\n"}12º andar - Datacenter B
                </Text>
              </View>
            </View>
          </View>

          <Pressable
            style={estilos.BotaoSalvarAlteracao}
            onPress={() => router.back()}
          >
            <Image
              style={estilos.iconeBotaoSalvarAlteracao}
              source={require("@/assets/imgs/SalvarAlteracao.png")}
            />
            <Text style={estilos.textoBotaoSalvarAlteracao}>
              Salvar alterações
            </Text>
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
    height: 280,
    borderRadius: 10,
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "center",
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    marginTop: 170,
    backgroundColor: "#FFFF",
    padding: 14,
  },
  tituloMudarDados: {
    fontSize: 23,
    fontWeight: "bold",
    marginBottom: 18,
  },
  ViewInput: {
    width: 306,
    height: 57,
    flexDirection: "column",
    justifyContent: "flex-start",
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
  },
  select: {
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    borderRadius: 7,
    width: 306,
    height: 29,
    justifyContent: "center",
  },
  viewEquipe: {
    borderWidth: 0.3,
    borderColor: "rgba(13, 38, 63, 0.25)",
    borderRadius: 7,
    width: 335,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 20,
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
    width: 150,
    height: 50,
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
    width: 129,
    height: 26,
    alignItems: "center",
  },
  iconeLocalizacao: {
    width: 17,
    height: 17,
    marginRight: 5,
  },
  textoLocalizacao: {
    fontSize: 10,
    color: "rgba(13, 38, 63, 1)",
    opacity: 0.75,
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