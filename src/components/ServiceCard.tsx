import { Clock } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import { Brand } from '@/constants/theme';

type ServiceCardProps = {
  categoria: string;
  titulo: string;
  horaInicio: string;
  prazo: string;
  prazoColor?: string;
};

export default function ServiceCard({
  categoria,
  titulo,
  horaInicio,
  prazo,
  prazoColor = Brand.pendentes,
}: ServiceCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.titles}>
          <Text style={styles.categoria}>{categoria.toUpperCase()}</Text>
          <Text style={[styles.titulo, { color: prazoColor }]}>
            {titulo.toUpperCase()}
          </Text>
        </View>

        <View style={[styles.badge, { backgroundColor: prazoColor }]}>
          <Text style={styles.badgeText}>{prazo}</Text>
        </View>
      </View>

      <View style={styles.timeBox}>
        <Text style={styles.timeLabel}>Hora de Início do serviço:</Text>
        <Text style={styles.time}>{horaInicio}</Text>
        <Clock color={Brand.azulPrincipal} size={32} strokeWidth={2.2} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    gap: 5,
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
  top: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  titles: {
    flex: 1,
  },
  categoria: {
    color: Brand.textoSecundario,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
  },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    color: Brand.white,
    fontSize: 13,
    fontWeight: '800',
  },
  timeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Brand.azulClaro,
  },
  timeLabel: {
    color: Brand.azulEscuro,
    fontSize: 15,
    fontWeight: '600',
  },
  time: {
    color: Brand.azulPrincipal,
    fontSize: 25,
    fontWeight: '600',
  },
});
