
import { useEffect, useState, useRef } from "react";
import { StyleSheet, View, Text, Pressable, Image, Alert } from "react-native";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";
import * as Location from "expo-location";

export default function Localizacao() {
  const mapaRef = useRef<MapView>(null);

  const [localizacao, setLocalizacao] = useState<{
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  } | null>(null);

  // Busca a localização ao abrir o aplicativo
  useEffect(() => {
    async function buscarLocalizacao() {
      try {
        const { status } =
          await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          Alert.alert("Atenção", "Permissão de localização negada!");
          return;
        }

        const posicao = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        const novaLocalizacao = {
          latitude: posicao.coords.latitude,
          longitude: posicao.coords.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        };

        setLocalizacao(novaLocalizacao);
      } catch (error) {
        console.log("Erro ao buscar localização:", error);
      }
    }

    buscarLocalizacao();
  }, []);

  // Centraliza o mapa na localização atual ao clicar no botão
  async function centralizarLocalizacao() {
    try {
      const posicao = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const novaLocalizacao = {
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      };

      setLocalizacao(novaLocalizacao);

      mapaRef.current?.animateToRegion(novaLocalizacao, 1000);

    } catch (error) {
      console.log("Erro ao atualizar localização:", error);
      Alert.alert("Erro", "Não foi possível atualizar sua localização.");
    }
  }

  return (
    <View style={estilos.view}>
      {localizacao ? (
        <MapView
          ref={mapaRef}
          style={estilos.mapa}
          provider={PROVIDER_GOOGLE}
          initialRegion={localizacao}
          showsUserLocation={true}
          showsMyLocationButton={false}
        />
      ) : (
        <Text>Buscando localização...</Text>
      )}

      <Pressable
        style={estilos.botao}
        onPress={centralizarLocalizacao}
      >
        <Image
          source={require("@/assets/imgs/iconeLocalizacao.png")}
          style={estilos.icone}
          resizeMode="contain"
        />
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  view: {
    flex: 1,
  },
  mapa: {
    flex: 1,
  },
  botao: {
    position: "absolute",
    bottom: 20,
    right: 20,
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#fff",
    elevation: 5,
  },
  icone: {
    width: 30,
    height: 30,
  },
});
