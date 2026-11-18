import { Calendar, MapPin, Users, type LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Brand } from '@/constants/theme';

// Só o que o Footer precisa receber do Tabs.
type FooterProps = {
  state: { index: number; routes: { key: string; name: string }[] };
  navigateToTab: (routeKey: string) => void;
};

const TABS: Record<string, { label: string; Icon: LucideIcon }> = {
  agenda: { label: 'Agenda', Icon: Calendar },
  equipe: { label: 'Equipe', Icon: Users },
  local: { label: 'Local', Icon: MapPin },
};

import type { Href } from 'expo-router';

const HOME_HREF: Record<string, Href> = {
  agenda: '/agenda',
  equipe: '/equipe',
  local: '/local',
};

export default function Footer({ state, navigateToTab }: FooterProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.content}>
        {state.routes.map((route, index) => {
          const tab = TABS[route.name];
          if (!tab) return null;

          const focused = state.index === index;
          const color = focused ? Brand.white : Brand.azulEscuro;

          return (
            <Pressable
              key={route.key}
              onPress={() => (focused ? router.navigate(HOME_HREF[route.name]) : navigateToTab(route.key))}
              style={[styles.item, focused && styles.itemActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={tab.label}>
              <tab.Icon color={color} size={26} strokeWidth={2} />
              <Text style={[styles.label, { color }]}>{tab.label}</Text>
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
    // sombra suave no topo, como no design
    shadowColor: Brand.azulPrincipal,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 8, // equivalente da sombra no Android
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 5,
    paddingHorizontal: 16,
  },
  item: {
    width: 96,            // largura fixa: o fundo azul não "pula" ao trocar de aba
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    backgroundColor: 'transparent',
  },
  itemActive: {
    backgroundColor: Brand.azulPrincipal,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
  },
})
