import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import ServiceCard from '@/components/ServiceCard';
import ClientCard from '@/components/ClientCard';
import DescriptionCard from '@/components/DescriptionCard';
import ActionButton from '@/components/ActionButton';
import ConfirmDialog from '@/components/ConfirmDialog';

import OrderStatusBar from '@/components/OrderStatusBar';
import { Brand } from '@/constants/theme';
import { CalendarSync, CircleCheck, CircleX } from 'lucide-react-native';
import { useState } from 'react';

export default function OrdemDetalheScreen() {
  // Lê o "id" da URL (/agenda/9482 -> "9482").
  const { id, status } = useLocalSearchParams<{ id: string; status?: string }>();

  // Ordens "anteriores" são histórico: só consulta, sem ações.
  const isHistorico = status === 'anteriores';
  const router = useRouter();

  const [confirmandoConclusao, setConfirmandoConclusao] = useState(false);

  const concluirOrdem = () => {
    setConfirmandoConclusao(false);
    // Futuro: aqui chamamos a API para mudar o status para "Concluído".
    // O ts força a lista a reagir mesmo se a categoria enviada for a mesma de antes.
    router.navigate({
      pathname: '/agenda',
      params: { categoria: 'todos', ts: String(Date.now()) },
    });
  };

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
      <ClientCard
        empresa="TechHub Soluções Corporativas"
        endereco="Av. Paulista, 1000 - 12º andar - Datacenter B"
        distancia="12Km"
      />
      <DescriptionCard
        descricao="Executar a infraestrutura de rede, o lançamento de cabos e as fusões ópticas para homologação de um link de alta performance (10 Gbps), garantindo a menor taxa de atenuação possível e a máxima estabilidade do sinal. para entrega do serviço."
      />
      {!isHistorico && (
        <View style={styles.actions}>
          <ActionButton
            label="Concluir"
            Icon={CircleCheck}
            onPress={() => setConfirmandoConclusao(true)}
          />
          <ActionButton
            label="Reagendar"
            Icon={CalendarSync}
            variant="warning"
            onPress={() => router.push({ pathname: '/agenda/reagendar', params: { id } })}
          />
        </View>
      )}
      <ConfirmDialog
        visible={confirmandoConclusao}
        title={`Tem certeza que deseja concluir a OS ${id}?`}
        cancelLabel="Não"
        confirmLabel="Sim, concluir"
        CancelIcon={CircleX}
        ConfirmIcon={CircleCheck}
        onCancel={() => setConfirmandoConclusao(false)}
        onConfirm={concluirOrdem}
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
  actions: {
    flexDirection: 'row', // botões lado a lado
    gap: 12,
    marginTop: 8,
  },
});