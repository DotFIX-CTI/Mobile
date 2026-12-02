import { Search } from "lucide-react-native";
import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

import { Brand, FontSize, Radius, Shadows, Spacing } from "@/constants/theme";

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export default function SearchBar({
  value,
  onChangeText,
  placeholder = "Buscar cliente, empresa ou protocolo...",
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);

  const iconColor = focused ? Brand.cinza : Brand.azulEscuro;

  return (
    <View style={styles.container}>
      <Search color={iconColor} size={26} strokeWidth={2.2} />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        placeholderTextColor={Brand.cinza}
        style={styles.input}
        returnKeyType="search"
        accessibilityLabel="Buscar cliente, empresa ou protocolo"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    height: 52,
    paddingLeft: Spacing["3xl"],
    paddingRight: Spacing.xs,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
    ...Shadows.card,
  },
  input: {
    flex: 1,
    fontSize: FontSize.xl,
    color: Brand.azulEscuro,
    ...({ outlineStyle: "none" } as object),
  },
});
