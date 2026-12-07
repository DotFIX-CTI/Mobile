import { BellOff, Trash2 } from "lucide-react-native";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useSession } from "@/auth/session";
import CardNotificacao from "@/components/CardNotificacao";
import Header from "@/components/Header";
import { Brand, FontSize, FontWeight, Radius, Spacing } from "@/constants/theme";
import { getApiErrorMessage } from "@/service/api-error";
import { listarAgendamentosDoUsuario } from "@/service/endpoints/agendamentos";
import {
  limparNotificacoesDoUsuario,
  marcarNotificacaoLida,
  sincronizarNotificacoes,
} from "@/service/notificacoes";
import type { Notificacao } from "@/types/dominio";

/** Intervalo de atualização enquanto a tela está aberta. */
const INTERVALO_ATUALIZACAO_MS = 60_000;

<<<<<<< HEAD
// ============================================================================
// [DADOS DE TESTE] Notificações mock criadas apenas para visualizar a tela.
// Criado em: src/app/TelaNotificacao/index.tsx
//
// Para remover: apague esta constante e troque o valor padrão do parâmetro
// `notificacoes` (logo abaixo) de `NOTIFICACOES_TESTE` de volta para `[]`.
// Quando a tela passar a receber os dados reais da API, este bloco inteiro
// pode ser excluído.
// ============================================================================
const NOTIFICACOES_TESTE: Notificacao[] = [
  {
    notificacaoID: 1,
    // [INTEGRAÇÃO] ID do agendamento aberto ao tocar nesta notificação.
    // Ajuste para um agendamento que exista no seu banco, se necessário.
    agendamentoID: 1,
    dataCriado: "2026-12-03T09:15:00",
  },
  {
    notificacaoID: 2,
    // [INTEGRAÇÃO] ID do agendamento aberto ao tocar nesta notificação.
    // Ajuste para um agendamento que exista no seu banco, se necessário.
    agendamentoID: 2,
    dataCriado: "2026-12-02T16:40:00",
  },
];

export default function TelaNotificacao({
  // [DADOS DE TESTE] Enquanto não há integração com a API, usa as notificações
  // mock definidas acima para que a lista não apareça vazia.
  // Original: notificacoes = [],
  notificacoes = [],
}: TelaNotificacaoProps) {
=======
export default function TelaNotificacao() {
>>>>>>> e6d5f06 (feat:AcabouSoSubirParaMain)
  const router = useRouter();
  const { usuario } = useSession();

  const [lista, setLista] = useState<Notificacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(
    async (manterLista = false) => {
      if (!usuario) {
        setCarregando(false);
        return;
      }

      if (!manterLista) {
        setCarregando(true);
        setErro(null);
      }

      try {
        const agendamentos = await listarAgendamentosDoUsuario(usuario);

        // Agendamentos criados no web desde a última sincronização viram cards.
        const notificacoes = await sincronizarNotificacoes(usuario, agendamentos);

        setLista(notificacoes);
      } catch (error) {
        // Em uma atualização silenciosa mantém os cards já carregados.
        if (!manterLista) {
          setErro(
            getApiErrorMessage(
              error,
              "Não foi possível carregar as notificações.",
            ),
          );
        }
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

      // Enquanto a tela está aberta, procura novos agendamentos periodicamente.
      const intervalo = setInterval(() => {
        void carregar(true);
      }, INTERVALO_ATUALIZACAO_MS);

      return () => clearInterval(intervalo);
    }, [carregar]),
  );

  const atualizar = useCallback(() => {
    setAtualizando(true);
    void carregar(true);
  }, [carregar]);

  const limpar = useCallback(() => {
    if (!usuario || lista.length === 0) return;

    setLista([]);
    void limparNotificacoesDoUsuario(usuario).catch(() => undefined);
  }, [lista.length, usuario]);

  const abrirNotificacao = useCallback(
    (notificacao: Notificacao) => {
      setLista((atual) =>
        atual.filter(
          (item) => item.notificacaoID !== notificacao.notificacaoID,
        ),
      );

      if (usuario) {
        void marcarNotificacaoLida(usuario, notificacao.notificacaoID).catch(
          () => undefined,
        );
      }

      if (notificacao.agendamentoID == null) return;

      router.push({
        pathname: "/(tabs)/agenda/[id]",
        params: { id: String(notificacao.agendamentoID) },
      });
    },
    [router, usuario],
  );

  return (
    <View style={estilos.container}>
      <Header variant="back" />

      <View style={estilos.cabecalho}>
        <Text style={estilos.titulo}>Notificações</Text>

        <Pressable
          onPress={limpar}
          disabled={lista.length === 0}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Limpar notificações"
          style={({ pressed }) => [
            estilos.botaoLimpar,
            lista.length === 0 && estilos.botaoLimparDesativado,
            pressed && estilos.botaoLimparPressionado,
          ]}
        >
          <Trash2 color={Brand.azulPrincipal} size={18} strokeWidth={2} />
          <Text style={estilos.botaoLimparTexto}>Limpar</Text>
        </Pressable>
      </View>

      {carregando ? (
        <View style={estilos.estado}>
          <ActivityIndicator color={Brand.azulPrincipal} size="large" />
          <Text style={estilos.estadoTexto}>Carregando notificações...</Text>
        </View>
      ) : erro ? (
        <View style={estilos.estado}>
          <Text style={estilos.erroTexto}>{erro}</Text>
          <Pressable style={estilos.botaoTentar} onPress={() => void carregar()}>
            <Text style={estilos.botaoTentarTexto}>Tentar novamente</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={lista}
          keyExtractor={(notificacao) => String(notificacao.notificacaoID)}
          renderItem={({ item }) => (
            <CardNotificacao
              dataCriado={item.dataCriado}
              titulo={item.titulo}
              mensagem={item.mensagem}
              onPress={() => abrirNotificacao(item)}
            />
          )}
          contentContainerStyle={[
            estilos.lista,
            lista.length === 0 && estilos.listaVazia,
          ]}
          showsVerticalScrollIndicator={false}
          refreshing={atualizando}
          onRefresh={atualizar}
          ListEmptyComponent={
            <View style={estilos.vazio}>
              <BellOff color={Brand.cinza} size={40} strokeWidth={1.8} />
              <Text style={estilos.vazioTitulo}>Nenhuma notificação</Text>
              <Text style={estilos.vazioTexto}>
                Quando o web cadastrar um novo agendamento, ele aparecerá aqui.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.xl,
    marginTop: Spacing["3xl"],
    marginBottom: Spacing["3xl"],
    marginHorizontal: Spacing["4xl"],
  },
  titulo: {
    flexShrink: 1,
    color: Brand.azulEscuro,
    fontSize: FontSize["6xl"],
    fontWeight: FontWeight.bold,
  },
  botaoLimpar: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: Radius.pill,
    backgroundColor: Brand.azulTint,
  },
  botaoLimparDesativado: {
    opacity: 0.4,
  },
  botaoLimparPressionado: {
    opacity: 0.7,
  },
  botaoLimparTexto: {
    color: Brand.azulPrincipal,
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
  },
  lista: {
    gap: Spacing.xl,
    paddingHorizontal: Spacing["4xl"],
    paddingBottom: Spacing["5xl"],
  },
  listaVazia: {
    flexGrow: 1,
    justifyContent: "center",
  },
  vazio: {
    alignItems: "center",
    gap: Spacing.md,
    paddingHorizontal: Spacing["4xl"],
  },
  vazioTitulo: {
    color: Brand.azulEscuro,
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.bold,
    textAlign: "center",
  },
  vazioTexto: {
    color: Brand.textoSecundario,
    fontSize: FontSize.base,
    textAlign: "center",
  },
  estado: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.lg,
    paddingHorizontal: Spacing["4xl"],
  },
  estadoTexto: {
    color: Brand.textoSecundario,
    fontSize: FontSize.base,
    textAlign: "center",
  },
  erroTexto: {
    color: Brand.atrasados,
    fontSize: FontSize.base,
    textAlign: "center",
  },
  botaoTentar: {
    backgroundColor: Brand.azulPrincipal,
    borderRadius: 12,
    paddingHorizontal: Spacing["5xl"],
    paddingVertical: Spacing.xl,
  },
  botaoTentarTexto: {
    color: Brand.white,
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
  },
});
