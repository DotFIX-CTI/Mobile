// app/index.tsx
import { Redirect } from "expo-router";

export default function Index() {
  // Redireciona imediatamente para app/usuario/perfil.tsx
  return <Redirect href="/perfil" />;
}
