import { Brand } from "@/constants/theme";
import { Stack } from "expo-router";

export default function AgendaLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Brand.background },
      }}
    />
  );
}
