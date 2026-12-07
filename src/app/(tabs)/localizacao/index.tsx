import * as Location from "expo-location";
import { useFocusEffect } from "expo-router";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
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
import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from "@/constants/theme";
import {
  classificarAgendamento,
  corDaCategoria,
  isAgendamentoCancelado,
} from "@/service/agenda-status";
import { getApiErrorMessage } from "@/service/api-error";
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

async function buscarAgendamentos(
  usuario: Funcionario,
): Promise<Agendamento[]> {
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

  // Garante que o enquadramento inicial aconteÃ§a apenas uma vez.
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
      setErro(getApiErrorMessage(error, "NÃ£o foi possÃ­vel carregar o mapa."));
    } finally {
      setCarregando(false);
    }
  }, [usuario]);

  useFocusEffect(
    useCallback(() => {
      void carregarMapa();
    }, [carregarMapa]),
  );

  // Busca a localizaÃ§Ã£o do aparelho ao abrir a tela.
  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      void (async () => {
        try {
          const servicosAtivos = await Location.hasServicesEnabledAsync();
          if (!servicosAtivos) {
            Alert.alert(
<<<<<<< HEAD
              "LocalizaÃ§Ã£o desativada",
              "Ative o GPS/localizaÃ§Ã£o do celular para mostrar sua posiÃ§Ã£o no mapa.",
=======
              "Localização desativada",
              "Ative o GPS/localização do celular para mostrar sua posição no mapa.",
>>>>>>> e6d5f06 (feat:AcabouSoSubirParaMain)
            );
            return;
          }

          const { status } = await Location.requestForegroundPermissionsAsync();

          if (status !== "granted") {
            Alert.alert(
<<<<<<< HEAD
              "PermissÃ£o necessÃ¡ria",
              "Permita o acesso Ã  localizaÃ§Ã£o para mostrar sua posiÃ§Ã£o no mapa.",
=======
              "Permissão necessária",
              "Permita o acesso à localização para mostrar sua posição no mapa.",
>>>>>>> e6d5f06 (feat:AcabouSoSubirParaMain)
            );
            return;
          }

          const ultimaPosicao = await Location.getLastKnownPositionAsync();
          const posicao =
            ultimaPosicao ??
            (await Location.getCurrentPositionAsync({
              accuracy: Location.Accuracy.Balanced,
            }));

          if (!ativo) return;

          setLocalizacao({
            latitude: posicao.coords.latitude,
            longitude: posicao.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
        } catch {
          // MantÃ©m a regiÃ£o padrÃ£o caso o GPS nÃ£o esteja disponÃ­vel.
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
      agendamentos.filter((item) => {
        if (!coordenadaValida(item.latitude, item.longitude)) return false;
        if (isAgendamentoCancelado(item)) return false;

        const categoria = classificarAgendamento(item);
        return categoria === "pendentes" || categoria === "atrasados";
      }),
    [agendamentos],
  );

  const totalAtrasados = useMemo(
    () =>
      agendamentosNoMapa.filter(
        (item) => classificarAgendamento(item) === "atrasados",
      ).length,
    [agendamentosNoMapa],
  );

  const totalPendentes = useMemo(
    () =>
      agendamentosNoMapa.filter(
        (item) => classificarAgendamento(item) === "pendentes",
      ).length,
    [agendamentosNoMapa],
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

  // Enquadramento inicial, executado UMA Ãºnica vez:
  // 1) se achou a localizaÃ§Ã£o do usuÃ¡rio, foca nela;
  // 2) senÃ£o, enquadra as sedes e ordens (quando jÃ¡ carregadas).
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
      const servicosAtivos = await Location.hasServicesEnabledAsync();
      if (!servicosAtivos) {
        Alert.alert(
<<<<<<< HEAD
          "LocalizaÃ§Ã£o desativada",
          "Ative o GPS/localizaÃ§Ã£o do celular e tente novamente.",
=======
          "Localização desativada",
          "Ative o GPS/localização do celular e tente novamente.",
>>>>>>> e6d5f06 (feat:AcabouSoSubirParaMain)
        );
        return;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
<<<<<<< HEAD
          "PermissÃ£o necessÃ¡ria",
          "Permita o acesso Ã  localizaÃ§Ã£o para centralizar o mapa.",
=======
          "Permissão necessária",
          "Permita o acesso à localização para centralizar o mapa.",
>>>>>>> e6d5f06 (feat:AcabouSoSubirParaMain)
        );
        return;
      }

      const ultimaPosicao = await Location.getLastKnownPositionAsync();
      const posicao =
        ultimaPosicao ??
        (await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        }));

      const novaLocalizacao: Regiao = {
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };

      setLocalizacao(novaLocalizacao);
      mapaRef.current?.animateToRegion(novaLocalizacao, 800);
    } catch {
      Alert.alert(
        "Erro",
<<<<<<< HEAD
        "NÃ£o foi possÃ­vel obter sua localizaÃ§Ã£o. Verifique se o GPS estÃ¡ ativo e tente em um local com sinal.",
=======
        "Não foi possível obter sua localização. Verifique se o GPS está ativo e tente em um local com sinal.",
>>>>>>> e6d5f06 (feat:AcabouSoSubirParaMain)
      );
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
        {agendamentosNoMapa.map((agendamento) => {
          const categoria = classificarAgendamento(agendamento) as
            | "pendentes"
            | "atrasados";

          return (
            <Marker
              key={`agendamento-${agendamento.agendamentoID}`}
              coordinate={{
                latitude: Number(agendamento.latitude),
                longitude: Number(agendamento.longitude),
              }}
              title={`FIX-${agendamento.agendamentoID} – ${agendamento.nomeCliente}`}
              description={`${agendamento.nomeServico} – ${formatarDataHora(
                agendamento.dataAgendamento,
              )}`}
              pinColor={corDaCategoria(categoria)}
            />
          );
        })}
      </MapView>

      {carregando ? (
        <View style={estilos.overlay}>
          <ActivityIndicator color={Brand.azulPrincipal} size="large" />
          <Text style={estilos.overlayTexto}>Carregando pontos...</Text>
        </View>
      ) : null}

      {erro ? (
        <Pressable
          style={estilos.avisoErro}
          onPress={() => void carregarMapa()}
        >
          <Text style={estilos.avisoErroTexto}>
            {erro} Toque para tentar novamente.
          </Text>
        </Pressable>
      ) : null}

      <View style={estilos.legenda}>
        <Text style={estilos.legendaTitulo}>Ordens no mapa</Text>
        <View style={estilos.legendaItem}>
          <View
            style={[estilos.bolinha, { backgroundColor: Brand.azulPrincipal }]}
          />
          <Text style={estilos.legendaTexto}>Sedes ({sedesNoMapa.length})</Text>
        </View>
        <View style={estilos.legendaItem}>
          <View
            style={[estilos.bolinha, { backgroundColor: Brand.pendentes }]}
          />
          <Text style={estilos.legendaTexto}>Pendentes ({totalPendentes})</Text>
        </View>
        <View style={estilos.legendaItem}>
          <View
            style={[estilos.bolinha, { backgroundColor: Brand.atrasados }]}
          />
          <Text style={estilos.legendaTexto}>Atrasados ({totalAtrasados})</Text>
        </View>
      </View>

      <Pressable
        style={estilos.botao}
        onPress={() => void centralizarLocalizacao()}
        accessibilityRole="button"
        accessibilityLabel="Centralizar mapa na minha localizaÃ§Ã£o"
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
    top: Spacing["3xl"],
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingHorizontal: Spacing["3xl"],
    paddingVertical: Spacing.md,
    borderRadius: Radius.pill,
    backgroundColor: Brand.overlay,
  },
  overlayTexto: {
    color: Brand.azulEscuro,
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
  },
  avisoErro: {
    position: "absolute",
    top: Spacing["3xl"],
    left: Spacing["3xl"],
    right: Spacing["3xl"],
    padding: Spacing.xl,
    borderRadius: Radius.lg,
    backgroundColor: Brand.vermelhoClaro,
  },
  avisoErroTexto: {
    color: Brand.atrasados,
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
  },
  legenda: {
    position: "absolute",
    top: Spacing["3xl"],
    left: Spacing["3xl"],
    padding: Spacing.lg,
    gap: Spacing.sm,
    borderRadius: Radius.lg,
    backgroundColor: Brand.overlay,
  },
  legendaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  bolinha: {
    width: 10,
    height: 10,
    borderRadius: Radius.xs,
  },
  legendaTitulo: {
    color: Brand.azulEscuro,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    marginBottom: Spacing.xs,
  },
  legendaTexto: {
    color: Brand.azulEscuro,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
  },
  botao: {
    position: "absolute",
    bottom: Spacing["4xl"],
    right: Spacing["4xl"],
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
    borderRadius: Radius.pill,
    backgroundColor: Brand.white,
    elevation: 5,
  },
  icone: {
    width: 30,
    height: 30,
  },
});


