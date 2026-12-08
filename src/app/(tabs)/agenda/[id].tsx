import * as Location from "expo-location";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { CalendarSync, CircleCheck } from "lucide-react-native";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import ActionButton from "@/components/ActionButton";
import ClientCard from "@/components/ClientCard";
import DescriptionCard from "@/components/DescriptionCard";
import Header from "@/components/Header";
import OrderStatusBar from "@/components/OrderStatusBar";
import ServiceCard from "@/components/ServiceCard";
import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from "@/constants/theme";
import { classificarAgendamento, corDoStatus } from "@/service/agenda-status";
import { getApiErrorMessage } from "@/service/api-error";
import {
  atualizarAgendamento,
  obterAgendamento,
} from "@/service/endpoints/agendamentos";
import { listarStatusAgendamento } from "@/service/endpoints/catalogos";
import { distanciaKm, formatarDistancia } from "@/service/geo";
import { formatarDataHora } from "@/service/dates";
import type { Agendamento } from "@/types/dominio";
import React from "react";

function montarEndereco(agendamento: Agendamento): string {
  const numero = agendamento.numero ? `, ${agendamento.numero}` : "";
  const complemento = agendamento.complemento
    ? ` - ${agendamento.complemento}`
    : "";
  return `${agendamento.logradouro}${numero}${complemento} - ${agendamento.bairro}, ${agendamento.cidade}/${agendamento.estado}`;
}
export default function OrdemDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const agendamentoID = Number(id);

  const [agendamento, setAgendamento] = useState<Agendamento | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);
  const [distancia, setDistancia] = useState<number | null>(null);

  const carregar = useCallback(async () => {
    if (!Number.isFinite(agendamentoID)) {
      setErro("Ordem de serviço inválida.");
      setCarregando(false);
      return;
    }

    setCarregando(true);
    setErro(null);

    try {
      const dados = await obterAgendamento(agendamentoID);
      setAgendamento(dados);
    } catch (error) {
      setErro(
        getApiErrorMessage(
          error,
          "Não foi possível carregar a ordem de serviço.",
        ),
      );
    } finally {
      setCarregando(false);
    }
  }, [agendamentoID]);

  useFocusEffect(
    useCallback(() => {
      void carregar();
    }, [carregar]),
  );

  useEffect(() => {
    if (!agendamento) return;

    let ativo = true;

    void (async () => {
      try {
        const permissao = await Location.getForegroundPermissionsAsync();
        if (permissao.status !== "granted") return;

        const posicao =
          (await Location.getLastKnownPositionAsync()) ??
          (await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          }));

        if (!ativo || !posicao) return;

        const latitude = Number(agendamento.latitude);
        const longitude = Number(agendamento.longitude);

        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return;

        setDistancia(
          distanciaKm(
            posicao.coords.latitude,
            posicao.coords.longitude,
            latitude,
            longitude,
          ),
        );
      } catch {
        // Distância é apenas informativa; falhas silenciosas são aceitáveis.
      }
    })();

    return () => {
      ativo = false;
    };
  }, [agendamento]);

  const concluir = useCallback(async () => {
    if (!agendamento || salvando) return;

    const equipeID = agendamento.equipe?.equipeID;
    if (!equipeID) {
      Alert.alert(
        "Equipe não definida",
        "Não é possível concluir uma ordem de serviço sem equipe.",
      );
      return;
    }

    setSalvando(true);

    try {
      const status = await listarStatusAgendamento();
      const concluido =
        status.find((item) =>
          item.nomeStatus
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .includes("conclu"),
        ) ?? status.find((item) => item.statusAgendamentoID === 1);

      if (!concluido) {
        throw new Error("Status 'Concluído' não cadastrado na API.");
      }

      await atualizarAgendamento(agendamento.agendamentoID, {
        nomeCliente: agendamento.nomeCliente,
        emailCliente: agendamento.emailCliente,
        telefoneCliente: agendamento.telefoneCliente,
        nomeServico: agendamento.nomeServico,
        descricao: agendamento.descricao,
        cep: agendamento.cep,
        logradouro: agendamento.logradouro,
        bairro: agendamento.bairro,
        cidade: agendamento.cidade,
        estado: agendamento.estado,
        complemento: agendamento.complemento,
        numero: agendamento.numero,
        dataAgendamento: agendamento.dataAgendamento,
        equipeID,
        statusAgendamentoID: concluido.statusAgendamentoID,
      });

      Alert.alert("Ordem concluída", "A ordem de serviço foi concluída.");
      router.navigate("/(tabs)/agenda");
    } catch (error) {
      Alert.alert(
        "Não foi possível concluir",
        getApiErrorMessage(error, "Tente novamente."),
      );
    } finally {
      setSalvando(false);
    }
  }, [agendamento, router, salvando]);

  const pedirConfirmacao = useCallback(() => {
    if (Platform.OS === "web") {
      void concluir();
      return;
    }

    Alert.alert(
      "Concluir ordem",
      "Deseja realmente marcar esta ordem de serviço como concluída?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Concluir", onPress: () => void concluir() },
      ],
    );
  }, [concluir]);

  const concluido = agendamento
    ? classificarAgendamento(agendamento) === "anteriores"
    : false;

  return (
    <View style={styles.screen}>
      <Header variant="back" />

      {carregando ? (
        <View style={styles.estado}>
          <ActivityIndicator color={Brand.azulPrincipal} size="large" />
          <Text style={styles.estadoTexto}>Carregando ordem de serviço...</Text>
        </View>
      ) : erro ? (
        <View style={styles.estado}>
          <Text style={styles.erroTexto}>{erro}</Text>
          <Pressable style={styles.botaoTentar} onPress={() => void carregar()}>
            <Text style={styles.botaoTentarTexto}>Tentar novamente</Text>
          </Pressable>
        </View>
      ) : agendamento ? (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <OrderStatusBar
            protocolo={`FIX-${agendamento.agendamentoID}`}
            status={agendamento.statusAgendamento?.nomeStatus ?? "Agendado"}
          />

          <ServiceCard
            categoria={
              agendamento.equipe?.nomeEquipe ?? "Serviço técnico especializado"
            }
            titulo={agendamento.nomeServico}
            dataHora={formatarDataHora(agendamento.dataAgendamento)}
            prazo={agendamento.statusAgendamento?.nomeStatus ?? "Agendado"}
            prazoColor={corDoStatus(agendamento.statusAgendamento?.nomeStatus)}
          />

          <ClientCard
            empresa={agendamento.nomeCliente}
            endereco={montarEndereco(agendamento)}
            distancia={formatarDistancia(distancia)}
          />

          <DescriptionCard
            descricao={
              agendamento.descricao?.trim() || "Sem descrição informada."
            }
          />

          {agendamento.justificativaReagendamento ? (
            <View style={styles.justificativa}>
              <Text style={styles.justificativaTitulo}>
                Justificativa de reagendamento
              </Text>
              <Text style={styles.justificativaTexto}>
                {agendamento.justificativaReagendamento}
              </Text>
            </View>
          ) : null}

          {!concluido ? (
            <View style={styles.actions}>
              <ActionButton
                label="Concluir"
                Icon={CircleCheck}
                onPress={pedirConfirmacao}
                loading={salvando}
              />
              <ActionButton
                label="Reagendar"
                Icon={CalendarSync}
                variant="warning"
                disabled={salvando}
                onPress={() =>
                  router.push({
                    pathname: "/(tabs)/agenda/reagendar",
                    params: { id: String(agendamento.agendamentoID) },
                  })
                }
              />
            </View>
          ) : null}
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  content: {
    padding: Spacing["4xl"],
    gap: Spacing["3xl"],
    paddingBottom: Spacing["6xl"],
  },
  estado: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xl,
    padding: Spacing["5xl"],
  },
  estadoTexto: {
    color: Brand.textoSecundario,
    fontSize: FontSize.lg,
    textAlign: "center",
  },
  erroTexto: {
    color: Brand.atrasados,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
  },
  botaoTentar: {
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: Spacing["5xl"],
    borderRadius: Radius.md,
    backgroundColor: Brand.azulPrincipal,
  },
  botaoTentarTexto: {
    color: Brand.white,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
  },
  justificativa: {
    padding: Spacing["2xl"],
    gap: Spacing.sm,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.amareloClaro,
  },
  justificativaTitulo: {
    color: Brand.pendentes,
    fontSize: FontSize.base,
    fontWeight: FontWeight.extrabold,
  },
  justificativaTexto: {
    color: Brand.textoSecundario,
    fontSize: FontSize.base,
  },
  actions: {
    flexDirection: "row",
    gap: Spacing.xl,
    marginTop: Spacing.md,
  },
});



