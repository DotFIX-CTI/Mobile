import { Info } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';

type OrderStatusBarProps = {
  protocolo: string; // ex.: "FIX-9482"
  status: string;    // ex.: "Em execução"
};

export default function OrderStatusBar({ protocolo, status }: OrderStatusBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Info color={Brand.white} size={28} strokeWidth={2} />
        <Text style={styles.protocolo}>OS #{protocolo}</Text>
      </View>

      <View style={styles.statusPill}>
        {/* toUpperCase: o design mostra "EM EXECUÇÃO" em maiúsculas */}
        <Text style={styles.statusText}>{status.toUpperCase()}</Text>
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