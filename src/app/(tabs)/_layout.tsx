import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Tabs, useSegments } from "expo-router";
import React from "react";

export default function TabsLayout() {
  const segments = useSegments() as string[];

  const esconderHeader =
    segments.includes("[id]") || segments.includes("reagendar");

  return (
    <Tabs
      screenOptions={{
        header: () => (esconderHeader ? null : <Header />),
        headerShown: !esconderHeader,
      }}
      tabBar={(props) => <Footer state={props.state} />}
    >
      <Tabs.Screen name="agenda" options={{ title: "Agenda" }} />

      <Tabs.Screen name="perfil" options={{ title: "Equipe" }} />

      <Tabs.Screen name="localizacao" options={{ title: "Local" }} />

    </Tabs>
  );
}
