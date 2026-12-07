import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { SessionProvider, useSession } from "@/auth/session";

SplashScreen.preventAutoHideAsync().catch(() => undefined);

const PUBLIC_ROUTES = new Set([
  "esqueciminhasenha",
  "codigorecuperarsenha",
  "mudarsenha",
]);

function RootNavigator() {
  const { status } = useSession();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (status === "restoring") return;

    const root = segments[0];

    if (status === "anonymous" && root !== undefined && !PUBLIC_ROUTES.has(root)) {
      router.replace("/");
      return;
    }

    if (status === "authenticated" && root === undefined) {
      router.replace("/(tabs)/agenda");
    }
  }, [status, segments, router]);

  useEffect(() => {
    if (status === "restoring") return;
    SplashScreen.hideAsync().catch(() => undefined);
  }, [status]);

  if (status === "restoring") return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />

      <Stack.Screen name="esqueciminhasenha/index" />

      <Stack.Screen name="codigorecuperarsenha/index" />

      <Stack.Screen name="mudarsenha/index" />

      <Stack.Screen name="(tabs)" />

      <Stack.Screen name="TelaNotificacao/index" />

      <Stack.Screen name="editarperfil/index" />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SessionProvider>
        <RootNavigator />
      </SessionProvider>
    </SafeAreaProvider>
  );
}
