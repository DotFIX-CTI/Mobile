import { Tabs } from "expo-router";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        header: () => <Header />,
      }}
      tabBar={(props) => <Footer state={props.state} />}
    >
      <Tabs.Screen
        name="agenda"
        options={{ title: "Agenda" }}
      />

      <Tabs.Screen
        name="perfil"
        options={{ title: "Equipe" }}
      />

      <Tabs.Screen
        name="localizacao"
        options={{ title: "Local" }}
      />
    </Tabs>
  );
}