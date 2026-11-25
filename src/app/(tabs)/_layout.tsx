import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="agenda" />
      <Tabs.Screen name="perfil" />
      <Tabs.Screen name="localizacao" />
    </Tabs>
  );
}