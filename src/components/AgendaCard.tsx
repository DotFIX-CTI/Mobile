import { ChevronRight, Clock, MapPin, Users } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Brand } from "@/constants/theme";
import {
  classificarAgendamento,
  corDaCategoria,
} from "@/service/agenda-status";
import { formatarDataHora } from "@/service/dates";
import type { Agendamento } from "@/types/dominio";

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
          <Text style={styles.protocoloTexto}>FIX-{agendamento.agendamentoID}</Text>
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
    padding: 14,
    gap: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
    shadowColor: Brand.azulPrincipal,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  pressed: {
    opacity: 0.7,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  protocolo: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: Brand.azulClaro,
  },
  protocoloTexto: {
    color: Brand.azulPrincipal,
    fontSize: 12,
    fontWeight: "800",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  badgeTexto: {
    color: Brand.white,
    fontSize: 10,
    fontWeight: "800",
  },
  titulo: {
    color: Brand.azulEscuro,
    fontSize: 17,
    fontWeight: "700",
  },
  cliente: {
    color: Brand.textoSecundario,
    fontSize: 14,
    fontWeight: "600",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flexShrink: 1,
  },
  infoTexto: {
    flexShrink: 1,
    color: Brand.textoSecundario,
    fontSize: 13,
  },
  footer: {
    marginTop: 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  equipe: {
    color: Brand.textoSecundario,
    fontSize: 12,
    fontWeight: "600",
  },
});
