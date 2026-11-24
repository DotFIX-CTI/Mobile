import { useRouter } from "expo-router";
import { ArrowRight, CalendarClock } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import CategoryFilter, { type Categoria } from "@/components/CategoryFilter";
import OrderCounter from "@/components/OrderCounter";
import SearchBar from "@/components/SearchBar";
import { Brand } from "@/constants/theme";

export default function AgendaScreen() {
  const [search, setSearch] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("agendados");
  const router = useRouter();

  return (
    <View style={styles.container}>
      <SearchBar value={search} onChangeText={setSearch} />

      <OrderCounter count={6} />

      <CategoryFilter selected={categoria} onSelect={setCategoria} />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Abrir agendamento FIX-9482"
        onPress={() => router.push("/agenda/9482")}
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      >
        <View style={styles.iconContainer}>
          <CalendarClock size={24} color={Brand.white} strokeWidth={2} />
        </View>

        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>FIX-9482</Text>
          <Text style={styles.cardSubtitle}>Link Dedicado 10Gbps • 09:20</Text>
        </View>

        <ArrowRight size={22} color={Brand.azulPrincipal} strokeWidth={2.2} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Brand.background,
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 16,
  },
  card: {
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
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
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.995 }],
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Brand.azulPrincipal,
  },
  cardText: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    color: Brand.azulEscuro,
    fontSize: 16,
    fontWeight: "700",
  },
  cardSubtitle: {
    color: Brand.textoSecundario,
    fontSize: 13,
  },
});
