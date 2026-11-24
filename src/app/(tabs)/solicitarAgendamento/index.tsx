import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Brand } from "@/constants/theme";

export default function SolicitarAgendamentoScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Voltar"
        onPress={() => router.back()}
        style={styles.backButton}
      >
        <ArrowLeft size={22} color={Brand.azulPrincipal} strokeWidth={2.2} />
        <Text style={styles.backText}>Voltar</Text>
      </Pressable>

      <View style={styles.card}>
        <Text style={styles.title}>Solicitar reagendamento</Text>
        <Text style={styles.subtitle}>
          Selecione uma nova data e horário para o atendimento.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Brand.background,
    padding: 20,
    gap: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backText: {
    color: Brand.azulPrincipal,
    fontSize: 16,
    fontWeight: "700",
  },
  card: {
    padding: 16,
    gap: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
  },
  title: {
    color: Brand.azulEscuro,
    fontSize: 18,
    fontWeight: "700",
  },
  subtitle: {
    color: Brand.textoSecundario,
    fontSize: 14,
  },
});
