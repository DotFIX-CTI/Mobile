import { useState } from 'react';
import { StyleSheet, View } from 'react-native';


import CategoryFilter, { type Categoria } from '@/components/CategoryFilter';
import OrderCounter from '@/components/OrderCounter';
import SearchBar from '@/components/SearchBar';
import { Brand } from '@/constants/theme';

import { Link } from '../../../../.expo/types/router';

export default function AgendaScreen() {
  const [search, setSearch] = useState('');
  const [categoria, setCategoria] = useState<Categoria>('agendados');

  return (
    <View style={styles.container}>
      <SearchBar value={search} onChangeText={setSearch} />

      <OrderCounter count={6} />

      <CategoryFilter selected={categoria} onSelect={setCategoria} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Brand.background,
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 16,
  },
});