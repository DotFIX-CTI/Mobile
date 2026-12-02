import { ChevronRight, Clock, MapPin, Users } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Shadows,
  Spacing,
} from "@/constants/theme";
import {
  classificarAgendamento,
  corDaCategoria,
} from "@/service/agenda-status";
import { formatarDataHora } from "@/service/dates";
import type { Agendamento } from "@/types/dominio";
import React from "react";

type AgendaCardProps = {
  agendamento: Agendamento;
  onPress?: () => void;
};

export default function AgendaCard({ agendamento, onPress }: AgendaCardProps) {
  const categoria = classificarAgendamento(agendamento);
  const cor = corDaCategoria(categoria);
  const status = agendamento.statusAgendamento?.nomeStatus ?? "Agendado";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Ordem de serviço ${agendamento.agendamentoID}`}
    >
      <View style={styles.top}>
        <View style={styles.protocolo}>
          <Text style={styles.protocoloTexto}>
            FIX-{agendamento.agendamentoID}
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: cor }]}>
          <Text style={styles.badgeTexto}>{status.toUpperCase()}</Text>
        </View>
      </View>

      <Text style={styles.titulo} numberOfLines={1}>
        {agendamento.nomeServico}
      </Text>
      <Text style={styles.cliente} numberOfLines={1}>
        {agendamento.nomeCliente}
      </Text>

      <View style={styles.infoRow}>
        <Clock color={Brand.azulPrincipal} size={16} strokeWidth={2.2} />
        <Text style={styles.infoTexto}>
          {formatarDataHora(agendamento.dataAgendamento)}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <MapPin color={Brand.azulPrincipal} size={16} strokeWidth={2.2} />
        <Text style={styles.infoTexto} numberOfLines={1}>
          {agendamento.logradouro}
          {agendamento.numero ? `, ${agendamento.numero}` : ""} -{" "}
          {agendamento.cidade}/{agendamento.estado}
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.infoRow}>
          <Users color={Brand.textoSecundario} size={16} strokeWidth={2.2} />
          <Text style={styles.equipe}>
            {agendamento.equipe?.nomeEquipe ?? "Sem equipe"}
          </Text>
        </View>
        <ChevronRight color={Brand.cinza} size={22} strokeWidth={2.2} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing["2xl"],
    gap: Spacing.sm,
    borderRadius: Radius["2xl"],
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
    ...Shadows.card,
  },
  pressed: {
    opacity: 0.7,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  protocolo: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    backgroundColor: Brand.azulClaro,
  },
  protocoloTexto: {
    color: Brand.azulPrincipal,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.extrabold,
  },
  badge: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
  },
  badgeTexto: {
    color: Brand.white,
    fontSize: FontSize.xxs,
    fontWeight: FontWeight.extrabold,
  },
  titulo: {
    color: Brand.azulEscuro,
    fontSize: FontSize["2xl"],
    fontWeight: FontWeight.bold,
  },
  cliente: {
    color: Brand.textoSecundario,
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    flexShrink: 1,
  },
  infoTexto: {
    flexShrink: 1,
    color: Brand.textoSecundario,
    fontSize: FontSize.md,
  },
  footer: {
    marginTop: Spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  equipe: {
    color: Brand.textoSecundario,
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
  },
});
