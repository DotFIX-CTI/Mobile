import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { Brand } from "@/constants/theme";

export default function ReagendarScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reagendar OS #FIX-{id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Brand.background,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: Brand.azulEscuro,
  },
});
