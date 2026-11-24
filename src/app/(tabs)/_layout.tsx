import { Tabs, useSegments } from "expo-router";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function TabsLayout() {
  const segments = useSegments() as string[];
  const isDetail = segments.length > 2;

  return (
    <Tabs
      tabBar={(props) => <Footer {...props} />}
      screenOptions={{
        header: () => <Header variant={isDetail ? "back" : "home"} />,
      }}
    >
      <Tabs.Screen name="perfil/index" />
      <Tabs.Screen name="agenda/index" />
      <Tabs.Screen name="localizacao/index" />
    </Tabs>
  );
}
