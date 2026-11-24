import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Brand } from '@/constants/theme';

type ActionButtonProps = {
  label: string;
  Icon: LucideIcon;
  onPress: () => void;
  variant?: 'primary' | 'warning' | 'outline'; // primary = azul sólido, warning = amarelo claro, outline = contorno
};

// Cada variante define fundo, borda e a cor do texto/ícone.
const VARIANTS = {
  primary: { background: Brand.azulPrincipal, border: Brand.azulPrincipal, color: Brand.white },
  warning: { background: '#F6F4E4', border: Brand.emExecucao, color: Brand.emExecucao },
  outline: { background: 'transparent', border: Brand.azulPrincipal, color: Brand.azulPrincipal },
} as const;

export default function ActionButton({
  label,
  Icon,
  onPress,
  variant = 'primary',
}: ActionButtonProps) {
  const v = VARIANTS[variant];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: v.background, borderColor: v.border },
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}>
      <Icon color={v.color} size={22} strokeWidth={2.2} />
      <Text style={[styles.label, { color: v.color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1, // dois botões lado a lado dividem a largura igualmente
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 2,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.6,
  },
});