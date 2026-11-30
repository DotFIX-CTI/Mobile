import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, BoxSelect, Check } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { Brand } from "@/constants/theme";
import Header from "@/components/Header";
import OrderStatusBar from "@/components/OrderStatusBar";
import ServiceCard from "@/components/ServiceCard";
import ClientCard from "@/components/ClientCard";
import Card from "@/components/Card";
import { useState } from "react";
import { opacity } from "react-native-reanimated/lib/typescript/Colors";

export default function SolicitarAgendamentoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [checked, setChecked] = useState(false);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <OrderStatusBar protocolo={`FIX-${id}`} status="Em execução" />
      <ServiceCard
        categoria="Serviço Técnico Especializado"
        titulo="Link Dedicado 10Gbps"
        horaInicio="09:20"
        prazo="No Prazo"
      />
    <Card>
      <Text style={styles.labelCardJustificativa}>Justificativa</Text>
      <TextInput placeholder="Digite a justificativa aqui..." style={styles.textInput} multiline/>
    </Card>

    <Card>
      <Text style={styles.labelCard}>Tem certeza que deseja reagendar?</Text>
      <Text style={styles.descriptionCard}>Isso irá cancelar o agendamento atual e irá criar uma nova solicitação de reagendamento para o horário mais próximo disponível.</Text>
      <Pressable
        style={styles.checkBoxContainer}
        onPress={() => setChecked(!checked)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
      >
        <View style={[styles.checkBox, checked && styles.checked]}>
          {checked && <Check size={17} color="#FFFFFF" />}
        </View>
        <Text style={styles.checkText}>Sim, desejo reagendar</Text>
      </Pressable>
    </Card>


    <Pressable
        accessibilityRole="button"
        accessibilityLabel="Solicitar reagendamento"
        disabled={!checked} // Desabilitar o botão se não estiver marcado
        onPress={() =>
          router.push("/(tabs)/agenda/")}
        style={({ pressed }) => [
          styles.button,
          {opacity: checked ? 1 : 0.5} ,// Diminuir a opacidade se não estiver marcado
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Confirmar Solicitacao</Text>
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
  labelCardJustificativa: {
    fontSize: 16,
    fontWeight: "700",
    color: Brand.azulPrincipal,
  },
  labelCard: {
    fontSize: 20,
    fontWeight: "700",
    color: Brand.azulEscuro,
  },
  textInput: {
    minHeight: 100, 
    width: "100%",
    borderWidth: 1,
    borderRadius: 8,
    borderColor: Brand.borda,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    color: Brand.textoSecundario,
    textAlignVertical: "top",
  },
  checkBoxContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 2,
  },
  checkBox: {
    width: 24,
    height: 24,
    borderWidth: 1.5,
    borderColor: "#0754B8",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  checked: {
    backgroundColor: "#0754B8",
  },
  checkText: {
    fontSize: 14,
    color: Brand.textoSecundario,
    marginLeft: 8,
  },
  button: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 14,
    backgroundColor: Brand.atrasados,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: Brand.white,
    fontSize: 16,
    fontWeight: "700",
  },
  descriptionCard: {
    fontSize: 14,
    color: Brand.textoSecundario,
  },
});
