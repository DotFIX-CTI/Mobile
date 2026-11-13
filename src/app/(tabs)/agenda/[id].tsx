import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import ServiceCard from '@/components/ServiceCard';

import OrderStatusBar from '@/components/OrderStatusBar';
import { Brand } from '@/constants/theme';

export default function OrdemDetalheScreen() {
  // Lê o "id" da URL (/agenda/9482 -> "9482").
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    // ScrollView porque a tela tem vários blocos e pode passar da altura
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}>
      {/* Dados de teste: depois virão da ordem de serviço real */}
      <OrderStatusBar protocolo={`FIX-${id}`} status="Em execução" />
      <ServiceCard
        categoria="Serviço Técnico Especializado"
        titulo="Link Dedicado 10Gbps"
        horaInicio="09:20"
        prazo="No Prazo"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Brand.background,
  },
  content: {
    padding: 20,
    gap: 16, // espaço entre os blocos que vamos adicionar
  },
});