import { useSession } from "@/auth/session";
import AgendaCard from "@/components/AgendaCard";
import CategoryFilter, { type Categoria } from "@/components/CategoryFilter";
import OrderCounter from "@/components/OrderCounter";
import SearchBar from "@/components/SearchBar";
import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from "@/constants/theme";
import {
  classificarAgendamento,
  isAgendamentoCancelado,
} from "@/service/agenda-status";
import { getApiErrorMessage } from "@/service/api-error";
import {
  listarAgendamentos,
  listarAgendamentosPorEquipe,
  listarAgendamentosPorFuncionario,
} from "@/service/endpoints/agendamentos";
import type { Agendamento, Funcionario } from "@/types/dominio";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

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

export default function AgendaScreen() {
  const router = useRouter();
  const { usuario } = useSession();

  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("todos");
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(
    async (manterLista = false) => {
      if (!usuario) return;

      if (!manterLista) setCarregando(true);
      setErro(null);

      try {
        const lista = await buscarAgendamentos(usuario);
        setAgendamentos(lista);
      } catch (error) {
        setErro(
          getApiErrorMessage(
            error,
            "Não foi possível carregar os agendamentos.",
          ),
        );
      } finally {
        setCarregando(false);
        setAtualizando(false);
      }
    },
    [usuario],
  );

  useFocusEffect(
    useCallback(() => {
      void carregar();
    }, [carregar]),
  );

  const atualizar = useCallback(() => {
    setAtualizando(true);
    void carregar(true);
  }, [carregar]);

  const filtrados = useMemo(() => {
    const termo = search.trim().toLowerCase();

    return agendamentos
      .filter((agendamento) => {
        if (isAgendamentoCancelado(agendamento)) return false;

        if (
          categoria !== "todos" &&
          classificarAgendamento(agendamento) !== categoria
        ) {
          return false;
        }

        if (!termo) return true;

        return [
          agendamento.nomeCliente,
          agendamento.nomeServico,
          agendamento.cidade,
          agendamento.bairro,
          agendamento.logradouro,
          agendamento.equipe?.nomeEquipe,
          `fix-${agendamento.agendamentoID}`,
          String(agendamento.agendamentoID),
        ].some((valor) => valor?.toLowerCase().includes(termo));
      })
      .sort(
        (a, b) =>
          new Date(a.dataAgendamento).getTime() -
          new Date(b.dataAgendamento).getTime(),
      );
  }, [agendamentos, categoria, search]);

  return (
    <View style={styles.container}>
      <SearchBar value={search} onChangeText={setSearch} />

      <OrderCounter count={filtrados.length} />

      <CategoryFilter selected={categoria} onSelect={setCategoria} />

      {carregando ? (
        <View style={styles.estado}>
          <ActivityIndicator color={Brand.azulPrincipal} size="large" />
          <Text style={styles.estadoTexto}>Carregando agendamentos...</Text>
        </View>
      ) : erro ? (
        <View style={styles.estado}>
          <Text style={styles.erroTexto}>{erro}</Text>
          <Pressable style={styles.botaoTentar} onPress={() => void carregar()}>
            <Text style={styles.botaoTentarTexto}>Tentar novamente</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filtrados}
          keyExtractor={(item) => String(item.agendamentoID)}
          renderItem={({ item }) => (
            <AgendaCard
              agendamento={item}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/agenda/[id]",
                  params: { id: String(item.agendamentoID) },
                })
              }
            />
          )}
          contentContainerStyle={styles.lista}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={atualizar}
              colors={[Brand.azulPrincipal]}
              tintColor={Brand.azulPrincipal}
            />
          }
          ListEmptyComponent={
            <View style={styles.estado}>
              <Text style={styles.estadoTexto}>
                Nenhuma ordem de serviço encontrada para este filtro.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Brand.background,
    paddingHorizontal: Spacing["4xl"],
    paddingTop: Spacing["3xl"],
    gap: Spacing["3xl"],
  },
  lista: {
    gap: Spacing.xl,
    paddingBottom: Spacing["5xl"],
  },
  estado: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xl,
    paddingVertical: Spacing["5xl"],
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
});
