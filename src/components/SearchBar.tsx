import { Search, SlidersHorizontal } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Brand } from '@/constants/theme';

type SearchBarProps = {
  value: string;                       // texto atual da busca
  onChangeText: (text: string) => void; // chamado a cada letra digitad
  placeholder?: string;
};

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Buscar cliente, empresa ou protocolo...',
}: SearchBarProps) {
  // Guarda se o campo está focado, para trocar a cor dos ícones.
  const [focused, setFocused] = useState(false);

  // Ícones escuros normalmente; cinza no estado do segundo design.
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
    flexDirection: 'row',       // lupa, campo e filtro lado a lado
    alignItems: 'center',
    gap: 8,
    height: 52,
    paddingLeft: 16,
    paddingRight: 4,
    borderRadius: 26,           // metade da altura = formato de pílula
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
    // sombra suave azulada
    shadowColor: Brand.azulPrincipal,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,               // sombra no Android
  },
  input: {
    flex: 1,                    // ocupa todo o espaço entre os dois ícones
    fontSize: 16,
    color: Brand.azulEscuro,
    // remove o contorno azul que o navegador desenha ao focar
    ...({ outlineStyle: 'none' } as object),
  },
  filterButton: {
    width: 44,                  // área de toque de 44x44, como no Header
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
});