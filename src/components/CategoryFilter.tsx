import { useEffect } from 'react';
import { CircleAlert, CircleCheck, History, Hourglass, List, type LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Brand } from '@/constants/theme';

export type Categoria = 'todos' | 'agendados' | 'anteriores' | 'em execucao' | 'atrasados';

// color = cor sólida (ativo e borda); tint = tom claro do fundo (inativo).
const CATEGORIAS: {
  key: Categoria;
  label: string;
  color: string;
  tint: string;
  Icon: LucideIcon;
}[] = [
  { key: 'todos', label: 'Todos', color: Brand.azulEscuro, tint: '#E6E8EC', Icon: List },
  { key: 'agendados', label: 'Agendados', color: Brand.agendados, tint: '#E4F6EA', Icon: CircleCheck },
  { key: 'anteriores', label: 'Anteriores', color: Brand.anteriores, tint: '#E8F1FD', Icon: History },
  { key: 'em execucao', label: 'Em Execução', color: Brand.emExecucao, tint: '#F6F4E4', Icon: Hourglass },
  { key: 'atrasados', label: 'Atrasados', color: Brand.atrasados, tint: '#FCE8EB', Icon: CircleAlert },
];

const SIZE = 44; // lado do chip fechado (também a área de toque mínima)

type ChipProps = {
  item: (typeof CATEGORIAS)[number];
  active: boolean;
  onPress: () => void;
};

function Chip({ item, active, onPress }: ChipProps) {
  // progress: 0 = fechado, 1 = aberto. Tudo é calculado a partir dele.
  const progress = useSharedValue(active ? 1 : 0);

  // Quando "active" muda, anima o progress até o novo valor.
  useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, { duration: 250 });
  }, [active, progress]);

  const chipStyle = useAnimatedStyle(() => ({
    flexGrow: progress.value, // 0 = só o tamanho base, 1 = ocupa o espaço livre
    backgroundColor: interpolateColor(progress.value, [0, 1], [item.tint, item.color]),
  }));

  // O texto só aparece na segunda metade da animação, quando já há espaço.
const labelStyle = useAnimatedStyle(() => ({
  opacity: interpolate(progress.value, [0.5, 1], [0, 1], 'clamp'),
  // 0 quando fechado: o texto não ocupa espaço e o ícone fica no centro
  maxWidth: interpolate(progress.value, [0, 1], [0, 140]),
}));

const iconColor = active ? Brand.white : item.color;

  return (
    <Animated.View style={[styles.chip, { borderColor: item.color }, chipStyle]}>
    <Pressable
      onPress={onPress}
      style={styles.pressable}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={item.label}>
      <item.Icon color={iconColor} size={22} strokeWidth={2.2} />
      {/* O texto fica sempre montado; só a opacidade e a largura mudam */}
      <Animated.Text numberOfLines={1} style={[styles.label, labelStyle]}>
        {item.label}
      </Animated.Text>
    </Pressable>
    </Animated.View>
  );
}

type CategoryFilterProps = {
  selected: Categoria;
  onSelect: (categoria: Categoria) => void;
};

export default function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <View style={styles.row}>
      {CATEGORIAS.map((item) => (
        <Chip
          key={item.key}
          item={item}
          active={item.key === selected}
          onPress={() => onSelect(item.key)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', // chips lado a lado, sempre na mesma fileira
    gap: 8,
  },
  chip: {
    flexBasis: SIZE,  // tamanho mínimo (fechado)
    flexShrink: 0,    // nunca encolhe abaixo do tamanho base
    height: SIZE,
    borderRadius: 16,
    borderWidth: 2,
    paddingLeft: 6,
    overflow: 'hidden', // corta o texto enquanto o chip ainda é estreito
  },
  pressable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  label: {
    color: Brand.white,
    fontSize: 16,
    fontWeight: '700',
  },
});