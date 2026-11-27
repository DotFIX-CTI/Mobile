import type { Href } from "expo-router";
import { useRouter } from "expo-router";
import {
  Calendar,
  MapPin,
  Users,
  type LucideIcon,
} from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Brand } from "@/constants/theme";

type FooterProps = {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
};

type TabName = "agenda" | "perfil" | "localizacao";

const TAB_KEYS: TabName[] = ["agenda", "perfil", "localizacao"];

const TABS: Record<TabName, { label: string; Icon: LucideIcon }> = {
  agenda: { label: "Agenda", Icon: Calendar },
  perfil: { label: "Equipe", Icon: Users },
  localizacao: { label: "Local", Icon: MapPin },
};

const HOME_HREF: Record<TabName, Href> = {
  agenda: "/agenda",
  perfil: "/perfil",
  localizacao: "/localizacao",
};

export default function Footer({ state }: FooterProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const currentRouteName = state.routes[state.index]?.name ?? "";

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.content}>
        {TAB_KEYS.map((tabName) => {
          const tab = TABS[tabName];

          const focused =
            currentRouteName === tabName ||
            currentRouteName.startsWith(`${tabName}/`);

          const color = focused ? Brand.white : Brand.azulEscuro;

          return (
            <Pressable
              key={tabName}
              onPress={() => router.navigate(HOME_HREF[tabName])}
              style={[styles.item, focused && styles.itemActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={tab.label}
            >
              <tab.Icon color={color} size={26} strokeWidth={2} />
              <Text style={[styles.label, { color }]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Brand.white,
    shadowColor: Brand.azulPrincipal,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 8,
  },
  content: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingVertical: 5,
    paddingHorizontal: 16,
  },
  item: {
    width: 96,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    backgroundColor: "transparent",
  },
  itemActive: {
    backgroundColor: Brand.azulPrincipal,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
  },
});