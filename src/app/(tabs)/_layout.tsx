import { Tabs } from 'expo-router';

import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function TabsLayout() {
  return (
    <Tabs
      // Troca a barra padrão pelo nosso Footer.
      tabBar={(props) => <Footer {...props} />}
      screenOptions={{
        // Header fixo com o logo .FIX nas 3 abas.
        header: () => <Header />,
      }}>
      <Tabs.Screen name="agenda" />
      <Tabs.Screen name="equipe" />
      <Tabs.Screen name="local" />
    </Tabs>
  );
}