import { CircleCheck, Map, MapPin, User } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Card from '@/components/Card';
import { Brand } from '@/constants/theme';

type ClientCardProps = {
  empresa: string;
  endereco: string;
  distancia: string;
  checkin?: string;
  children?: ReactNode;
};

export default function ClientCard({
  empresa,
  endereco,
  distancia,
  checkin,
  children,
}: ClientCardProps) {
  return (
    <Card>
      <View style={styles.topRow}>
        <View style={styles.row}>
          <User color={Brand.azulEscuro} size={26} strokeWidth={2} />
          <Text style={styles.title}>Cliente</Text>
        </View>
        <View style={styles.row}>
          <MapPin color={Brand.azulEscuro} size={24} strokeWidth={2} />
          <Text style={styles.distance}>{distancia}</Text>
        </View>
      </View>

      <Text style={styles.empresa}>{empresa}</Text>

      <View style={styles.row}>
        <Map color={Brand.textoSecundario} size={16} strokeWidth={2} />
        <Text style={styles.endereco}>{endereco}</Text>
      </View>

      <View style={styles.mapArea}>
        {children ?? <Text style={styles.mapHint}>Mapa</Text>}
      </View>

      {checkin ? (
        <View style={styles.row}>
          <CircleCheck color={Brand.agendados} size={16} strokeWidth={2.2} />
          <Text style={styles.checkin}>{checkin}</Text>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    color: Brand.azulEscuro,
    fontSize: 20,
    fontWeight: '600',
  },
  distance: {
    color: Brand.azulEscuro,
    fontSize: 20,
    fontWeight: '600',
  },
  empresa: {
    color: Brand.textoSecundario,
    fontSize: 14,
    fontWeight: '600',
  },
  endereco: {
    flex: 1,
    color: Brand.textoSecundario,
    fontSize: 12,
    fontWeight: '600',
  },
  mapArea: {
    height: 100,
    borderRadius: 12,
    borderColor: Brand.borda,
    backgroundColor: Brand.corDeFundo,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  mapHint: {
    color: Brand.cinza,
    fontSize: 14,
  },
  checkin: {
    color: Brand.azulEscuro,
    fontSize: 12,
    fontWeight: '600',
  },
});
