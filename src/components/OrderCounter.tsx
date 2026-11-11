import { StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';

type OrderCounterProps = {
  count: number; // quantidade de ordens de serviço exibidas
};

export default function OrderCounter({ count }: OrderCounterProps) {
  // Singular só quando for exatamente 1, com qualquer outro valor (0, 2, 3...) é plural.
  const label = count === 1 ? 'Ordem de Serviço' : 'Ordens de Serviço';

  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{count}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingLeft: 5,
    flexDirection: 'row', // círculo e texto lado a lado
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    minWidth: 30,       
    height: 30,
    paddingHorizontal: 8, // com 2+ dígitos (ex.: 12) ele se alonga sem cortar
    borderRadius: 15,     // metade da altura = círculo
    backgroundColor: Brand.azulPrincipal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: Brand.white,
    fontSize: 19,
    fontWeight: '600',
  },
  label: {
    color: Brand.azulEscuro,
    fontSize: 18,
    fontWeight: '600',
  },
});