import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />

        <Stack.Screen name="esqueciminhasenha/index" />

        <Stack.Screen name="codigorecuperarsenha/index" />

        <Stack.Screen name="(tabs)" />

        <Stack.Screen name="editarperfil" />
      </Stack>
    </SafeAreaProvider>
  );
}