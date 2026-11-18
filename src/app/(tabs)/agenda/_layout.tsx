import { Stack } from 'expo-router';
import { Brand } from '@/constants/theme';

// Pilha da aba Agenda: a lista fica na base e o detalhe é empilhado por cima.
export default function AgendaLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // o Header de verdade vem do layout das abas
        contentStyle: { backgroundColor: Brand.background },
      }}
    />
  );
}