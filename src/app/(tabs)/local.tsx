import { StyleSheet, Text, View } from "react-native";

import { Brand } from "@/constants/theme";

export default function LocalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Local</Text>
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
    fontSize: 24,
    fontWeight: "700",
    color: Brand.azulEscuro,
  },
});
