import { useLocalSearchParams, useRouter } from "expo-router";
import { Check } from "lucide-react-native";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Brand } from "@/constants/theme";
import OrderStatusBar from "@/components/OrderStatusBar";
import ServiceCard from "@/components/ServiceCard";
import Card from "@/components/Card";
import { useState } from "react";
import { agendamentoService } from "@/service/agendamentoService";

export default function SolicitarAgendamentoScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [checked, setChecked] = useState(false);
  const [justificativa, setJustificativa] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit() {
    const agendamentoID = Number(id);
    const motivo = justificativa.trim();

    if (!Number.isInteger(agendamentoID) || agendamentoID <= 0) {
      setErrorMessage("Não foi possível identificar o agendamento.");
      return;
    }

    if (!motivo || !checked || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await agendamentoService.solicitarReagendamento(agendamentoID, motivo);
      router.replace("/(tabs)/agenda/");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível solicitar o reagendamento. Tente novamente.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <OrderStatusBar agendamentoID={Number(id)} status="Em execução" />
      <ServiceCard
        categoria="Serviço Técnico Especializado"
        titulo="Link Dedicado 10Gbps"
        horaInicio="09:20"
        prazo="No Prazo"
      />
    <Card>
      <Text style={styles.labelCardJustificativa}>Justificativa</Text>
      <TextInput
        accessibilityLabel="Justificativa do reagendamento"
        placeholder="Digite a justificativa aqui..."
        style={styles.textInput}
        value={justificativa}
        onChangeText={setJustificativa}
        multiline
      />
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
        disabled={!checked || !justificativa.trim() || isSubmitting}
        onPress={handleSubmit}
        style={({ pressed }) => [
          styles.button,
          {
            opacity:
              checked && justificativa.trim() && !isSubmitting ? 1 : 0.5,
          },
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>
          {isSubmitting ? "Enviando..." : "Confirmar solicitação"}
        </Text>
      </Pressable>
      {errorMessage ? (
        <Text accessibilityRole="alert" style={styles.errorText}>
          {errorMessage}
        </Text>
      ) : null}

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
  errorText: {
    color: Brand.atrasados,
    fontSize: 14,
  },
});
