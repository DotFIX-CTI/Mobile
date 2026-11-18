import { Search } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Brand } from '@/constants/theme';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
};

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Buscar cliente, empresa ou protocolo...',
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 52,
    paddingLeft: 16,
    paddingRight: 4,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: Brand.borda,
    backgroundColor: Brand.white,
    shadowColor: Brand.azulPrincipal,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Brand.azulEscuro,
    ...({ outlineStyle: 'none' } as object),
  },
});
