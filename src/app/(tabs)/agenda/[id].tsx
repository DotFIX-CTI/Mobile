import { useLocalSearchParams, useRouter } from "expo-router";
import { CalendarClock } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

import ClientCard from "@/components/ClientCard";
import DescriptionCard from "@/components/DescriptionCard";
import ServiceCard from "@/components/ServiceCard";

import OrderStatusBar from "@/components/OrderStatusBar";
import { Brand } from "@/constants/theme";

export default function OrdemDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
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
      <DescriptionCard descricao="Executar a infraestrutura de rede, o lançamento de cabos e as fusões ópticas para homologação de um link de alta performance (10 Gbps), garantindo a menor taxa de atenuação possível e a máxima estabilidade do sinal. para entrega do serviço." />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Solicitar reagendamento"
        onPress={() => router.push("../(tabs)/solicitarAgendamento/index")}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
      >
        <CalendarClock size={22} color={Brand.white} strokeWidth={2.2} />
        <Text style={styles.buttonText}>Solicitar reagendamento</Text>
      </Pressable>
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
    gap: 16,
  },
  button: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 14,
    backgroundColor: Brand.azulPrincipal,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: Brand.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
