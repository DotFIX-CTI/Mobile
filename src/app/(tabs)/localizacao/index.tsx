import { useFocusEffect } from "expo-router";
import * as Location from "expo-location";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

import { useSession } from "@/auth/session";
import { Brand } from "@/constants/theme";
import { getApiErrorMessage } from "@/service/api-error";
import { corDoStatus } from "@/service/agenda-status";
import { formatarDataHora } from "@/service/dates";
import {
  listarAgendamentos,
  listarAgendamentosPorEquipe,
  listarAgendamentosPorFuncionario,
} from "@/service/endpoints/agendamentos";
import { listarSedes } from "@/service/endpoints/catalogos";
import type { Agendamento, Funcionario, SedeDaEmpresa } from "@/types/dominio";

type Regiao = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

const REGIAO_PADRAO: Regiao = {
  latitude: -23.55052,
  longitude: -46.633308,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

async function buscarAgendamentos(usuario: Funcionario): Promise<Agendamento[]> {
  if (usuario.equipeID != null) {
    return listarAgendamentosPorEquipe(usuario.equipeID);
  }

  const tipo = usuario.tipoFuncionario?.nomeTipo?.toLowerCase() ?? "";
  if (
    tipo.includes("admin") ||
    tipo.includes("colaborador") ||
    tipo.includes("gestor")
  ) {
    return listarAgendamentos();
  }

  return listarAgendamentosPorFuncionario(usuario.funcionarioID);
}

function coordenadaValida(latitude: string, longitude: string) {
  const lat = Number(latitude);
  const lon = Number(longitude);
  return Number.isFinite(lat) && Number.isFinite(lon) && lat !== 0 && lon !== 0;
}

export default function Local() {
  const { usuario } = useSession();
  const mapaRef = useRef<MapView>(null);

  // Garante que o enquadramento inicial aconteça apenas uma vez.
  const enquadrouRef = useRef(false);

  const [localizacao, setLocalizacao] = useState<Regiao | null>(null);
  const [gpsResolvido, setGpsResolvido] = useState(false);
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [sedes, setSedes] = useState<SedeDaEmpresa[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [mapaPronto, setMapaPronto] = useState(false);

  const carregarMapa = useCallback(async () => {
    setCarregando(true);
    setErro(null);

    try {
      const [listaAgendamentos, listaSedes] = await Promise.all([
        usuario ? buscarAgendamentos(usuario) : Promise.resolve([]),
        listarSedes(),
      ]);

      setAgendamentos(listaAgendamentos);
      setSedes(listaSedes);
    } catch (error) {
      setErro(getApiErrorMessage(error, "Não foi possível carregar o mapa."));
    } finally {
      setCarregando(false);
    }
  }, [usuario]);

  useFocusEffect(
    useCallback(() => {
      void carregarMapa();
    }, [carregarMapa]),
  );

  // Busca a localização do aparelho ao abrir a tela.
  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      void (async () => {
        try {
          const { status } = await Location.requestForegroundPermissionsAsync();

          if (status !== "granted") {
            Alert.alert("Atenção", "Permissão de localização negada!");
            return;
          }

          const posicao = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.High,
          });

          if (!ativo) return;

          setLocalizacao({
            latitude: posicao.coords.latitude,
            longitude: posicao.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
        } catch {
          // Mantém a região padrão caso o GPS não esteja disponível.
        } finally {
          if (ativo) setGpsResolvido(true);
        }
      })();

      return () => {
        ativo = false;
      };
    }, []),
  );

  const agendamentosNoMapa = useMemo(
    () =>
      agendamentos.filter((item) =>
        coordenadaValida(item.latitude, item.longitude),
      ),
    [agendamentos],
  );

  const sedesNoMapa = useMemo(
    () =>
      sedes.filter(
        (sede) =>
          Number.isFinite(sede.latitude) &&
          Number.isFinite(sede.longitude) &&
          sede.latitude !== 0 &&
          sede.longitude !== 0,
      ),
    [sedes],
  );

  // Enquadramento inicial, executado UMA única vez:
  // 1) se achou a localização do usuário, foca nela;
  // 2) senão, enquadra as sedes e ordens (quando já carregadas).
  useEffect(() => {
    if (!mapaPronto || !gpsResolvido || enquadrouRef.current) return;

    if (localizacao) {
      enquadrouRef.current = true;
      mapaRef.current?.animateToRegion(localizacao, 800);
      return;
    }

    if (carregando) return;

    const pontos = [
      ...agendamentosNoMapa.map((item) => ({
        latitude: Number(item.latitude),
        longitude: Number(item.longitude),
      })),
      ...sedesNoMapa.map((sede) => ({
        latitude: Number(sede.latitude),
        longitude: Number(sede.longitude),
      })),
    ];

    if (pontos.length === 0) return;

    enquadrouRef.current = true;
    mapaRef.current?.fitToCoordinates(pontos, {
      edgePadding: { top: 60, right: 60, bottom: 60, left: 60 },
      animated: true,
    });
  }, [
    mapaPronto,
    gpsResolvido,
    localizacao,
    carregando,
    agendamentosNoMapa,
    sedesNoMapa,
  ]);

  async function centralizarLocalizacao() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("Atenção", "Permissão de localização negada!");
        return;
      }

      const posicao = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const novaLocalizacao: Regiao = {
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };

      // Não altera o estado: apenas move a câmera, sem disparar outros efeitos.
      mapaRef.current?.animateToRegion(novaLocalizacao, 800);
    } catch {
      Alert.alert("Erro", "Não foi possível atualizar sua localização.");
    }
  }

  return (
    <View style={estilos.view}>
      <MapView
        ref={mapaRef}
        style={estilos.mapa}
        provider={Platform.OS === "android" ? PROVIDER_GOOGLE : undefined}
        initialRegion={REGIAO_PADRAO}
        showsUserLocation
        showsMyLocationButton={false}
        onMapReady={() => setMapaPronto(true)}
      >
        {sedesNoMapa.map((sede) => (
          <Marker
            key={`sede-${sede.sedeDaEmpresaID}`}
            coordinate={{
              latitude: Number(sede.latitude),
              longitude: Number(sede.longitude),
            }}
            title={sede.logradouro}
            description={`${sede.bairro} - ${sede.cidade}/${sede.estado}`}
            pinColor={Brand.azulPrincipal}
          />
        ))}

        {agendamentosNoMapa.map((agendamento) => (
          <Marker
            key={`agendamento-${agendamento.agendamentoID}`}
            coordinate={{
              latitude: Number(agendamento.latitude),
              longitude: Number(agendamento.longitude),
            }}
            title={`FIX-${agendamento.agendamentoID} • ${agendamento.nomeCliente}`}
            description={`${agendamento.nomeServico} • ${formatarDataHora(
              agendamento.dataAgendamento,
            )}`}
            pinColor={corDoStatus(agendamento.statusAgendamento?.nomeStatus)}
          />
        ))}
      </MapView>

      {carregando ? (
        <View style={estilos.overlay}>
          <ActivityIndicator color={Brand.azulPrincipal} size="large" />
          <Text style={estilos.overlayTexto}>Carregando pontos...</Text>
        </View>
      ) : null}

      {erro ? (
        <Pressable style={estilos.avisoErro} onPress={() => void carregarMapa()}>
          <Text style={estilos.avisoErroTexto}>
            {erro} Toque para tentar novamente.
          </Text>
        </Pressable>
      ) : null}

      <View style={estilos.legenda}>
        <View style={estilos.legendaItem}>
          <View
            style={[estilos.bolinha, { backgroundColor: Brand.azulPrincipal }]}
          />
          <Text style={estilos.legendaTexto}>Sede</Text>
        </View>
        <View style={estilos.legendaItem}>
          <View
            style={[estilos.bolinha, { backgroundColor: Brand.agendados }]}
          />
          <Text style={estilos.legendaTexto}>
            Ordens ({agendamentosNoMapa.length})
          </Text>
        </View>
      </View>

      <Pressable
        style={estilos.botao}
        onPress={() => void centralizarLocalizacao()}
        accessibilityRole="button"
        accessibilityLabel="Centralizar mapa na minha localização"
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
  overlay: {
    position: "absolute",
    top: 16,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#FFFFFFEE",
  },
  overlayTexto: {
    color: Brand.azulEscuro,
    fontSize: 13,
    fontWeight: "600",
  },
  avisoErro: {
    position: "absolute",
    top: 16,
    left: 16,
    right: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#FCE8EB",
  },
  avisoErroTexto: {
    color: Brand.atrasados,
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
  },
  legenda: {
    position: "absolute",
    top: 16,
    left: 16,
    padding: 10,
    gap: 6,
    borderRadius: 12,
    backgroundColor: "#FFFFFFEE",
  },
  legendaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  bolinha: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendaTexto: {
    color: Brand.azulEscuro,
    fontSize: 12,
    fontWeight: "600",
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