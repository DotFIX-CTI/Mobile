import { Info } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import { Brand } from '@/constants/theme';

interface OrderStatusBarProps {
  agendamentoID?: number;
  statusAgendamento?: { nomeStatus: string };
  protocolo?: string;
  status?: string;
}

export default function OrderStatusBar({
  agendamentoID,
  statusAgendamento,
  protocolo,
  status,
}: OrderStatusBarProps) {
  const protocoloLabel = protocolo ?? (agendamentoID ? `OS #${agendamentoID}` : '');
  const statusLabel = statusAgendamento?.nomeStatus ?? status ?? '';

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Info color={Brand.white} size={28} strokeWidth={2} />
        <Text style={styles.protocolo}>{protocoloLabel}</Text>
      </View>

      <View style={styles.statusPill}>
        {/* toUpperCase: o design mostra "EM EXECUÇÃO" em maiúsculas */}
        <Text style={styles.statusText}>{statusLabel.toUpperCase()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // protocolo à esquerda, status à direita
    padding: 6,
    borderRadius: 999,               // pílula
    backgroundColor: Brand.azulPrincipal,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 4,
  },
  protocolo: {
    color: Brand.white,
    fontSize: 16,
    fontWeight: '700',
  },
  statusPill: {
    borderWidth: 2,
    borderColor: Brand.white,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  statusText: {
    color: Brand.white,
    fontSize: 13,
    fontWeight: '800',
  },
});