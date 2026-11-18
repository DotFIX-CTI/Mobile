import { DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

import { AnimatedSplashOverlay } from "@/components/animated-icon";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    // O design só tem tema claro, então fixei o DefaultTheme
    // (antes ele alternava para escuro conforme o sistema).
    <ThemeProvider value={DefaultTheme}>
      <AnimatedSplashOverlay />
      {/* Stack = pilha de telas. As abas ficam na base; telas como a
          ordem de serviço serão empilhadas por cima, com o Header "Voltar". */}
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
