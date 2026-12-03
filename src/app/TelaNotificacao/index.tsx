import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import CardNotificacao from "@/components/CardNotificacao";
import { Brand, FontSize, FontWeight, Spacing } from "@/constants/theme";
import type { Notificacao } from "@/types/dominio";
import Header from "@/components/Header";

interface TelaNotificacaoProps {
  notificacoes?: Notificacao[];
}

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
  notificacoes = NOTIFICACOES_TESTE,
}: TelaNotificacaoProps) {
  const router = useRouter();

  // [INTEGRAÇÃO] Cópia local da lista: ao tocar em uma notificação ela é
  // removida desta lista, fazendo o card "sumir" da tela.
  const [lista, setLista] = useState<Notificacao[]>(notificacoes);

  // [INTEGRAÇÃO] Remove a notificação tocada e abre o agendamento
  // correspondente na tela src/app/(tabs)/agenda/[id].tsx.
  const abrirNotificacao = useCallback(
    (notificacao: Notificacao) => {
      setLista((atual) =>
        atual.filter(
          (item) => item.notificacaoID !== notificacao.notificacaoID,
        ),
      );

      if (notificacao.agendamentoID == null) return;

      router.push({
        pathname: "/(tabs)/agenda/[id]",
        params: { id: String(notificacao.agendamentoID) },
      });
    },
    [router],
  );

  return (
    <View style={estilos.container}>
      <Header variant="back" />
      <FlatList
        data={lista}
        keyExtractor={(notificacao) => String(notificacao.notificacaoID)}
        renderItem={({ item }) => (
          <CardNotificacao
            // [DADOS DE TESTE] Repassa o título mock (quando existir).
            dataCriado={item.dataCriado}
            // [INTEGRAÇÃO] Ao tocar, abre o agendamento e remove o card.
            onPress={() => abrirNotificacao(item)}
          />
        )}
        contentContainerStyle={estilos.lista}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={estilos.vazio}>
            <Text style={estilos.vazioTexto}>Nenhuma notificação por aqui.</Text>
          </View>
        }
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  lista: {
    padding: Spacing["4xl"],
    gap: Spacing.xl,
    flexGrow: 1,
  },
  vazio: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
  },
  vazioTexto: {
    color: Brand.textoSecundario,
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    textAlign: "center",
  },
});
