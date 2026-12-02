import {
  CircleAlert,
  CircleCheck,
  History,
  Hourglass,
  List,
  type LucideIcon,
} from "lucide-react-native";
import React, { useEffect } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from "@/constants/theme";
import type { CategoriaAgenda } from "@/service/agenda-status";

export type Categoria = CategoriaAgenda;

const CATEGORIAS: {
  key: Categoria;
  label: string;
  color: string;
  tint: string;
  Icon: LucideIcon;
}[] = [
  {
    key: "todos",
    label: "Todos",
    color: Brand.azulEscuro,
    tint: Brand.cinzaClaro,
    Icon: List,
  },
  {
    key: "agendados",
    label: "Agendados",
    color: Brand.agendados,
    tint: Brand.verdeClaro,
    Icon: CircleCheck,
  },
  {
    key: "anteriores",
    label: "Anteriores",
    color: Brand.anteriores,
    tint: Brand.azulTint,
    Icon: History,
  },
  {
    key: "pendentes",
    label: "Pendentes",
    color: Brand.pendentes,
    tint: Brand.amareloClaro,
    Icon: Hourglass,
  },
  {
    key: "atrasados",
    label: "Atrasados",
    color: Brand.atrasados,
    tint: Brand.vermelhoClaro,
    Icon: CircleAlert,
  },
];

const SIZE = 44;

type ChipProps = {
  item: (typeof CATEGORIAS)[number];
  active: boolean;
  onPress: () => void;
};

function Chip({ item, active, onPress }: ChipProps) {
  const progress = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, { duration: 250 });
  }, [active, progress]);

  const chipStyle = useAnimatedStyle(() => ({
    flexGrow: progress.value,
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [item.tint, item.color],
    ),
  }));

  const labelStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0.5, 1], [0, 1], "clamp"),
    maxWidth: interpolate(progress.value, [0, 1], [0, 140]),
  }));

  const iconColor = active ? Brand.white : item.color;

  return (
    <Animated.View
      style={[styles.chip, { borderColor: item.color }, chipStyle]}
    >
      <Pressable
        onPress={onPress}
        style={styles.pressable}
        accessibilityRole="button"
        accessibilityState={{ selected: active }}
        accessibilityLabel={item.label}
      >
        <item.Icon color={iconColor} size={22} strokeWidth={2.2} />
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

export default function CategoryFilter({
  selected,
  onSelect,
}: CategoryFilterProps) {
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
    flexDirection: "row",
    gap: Spacing.md,
  },
  chip: {
    flexBasis: SIZE,
    flexShrink: 0,
    height: SIZE,
    borderRadius: Radius["2xl"],
    borderWidth: 2,
    paddingLeft: Spacing.sm,
    overflow: "hidden",
  },
  pressable: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
  },
  label: {
    color: Brand.white,
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
  },
});
