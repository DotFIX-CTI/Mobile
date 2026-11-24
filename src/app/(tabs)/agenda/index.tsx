import { StyleSheet, View } from 'react-native';

import CategoryFilter, { type Categoria } from '@/components/CategoryFilter';
import OrderCounter from '@/components/OrderCounter';
import SearchBar from '@/components/SearchBar';
import { Brand } from '@/constants/theme';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import { Link } from '../../../../.expo/types/router';

export default function AgendaScreen() {
  const [search, setSearch] = useState('');
  const [categoria, setCategoria] = useState<Categoria>('agendados');
  const params = useLocalSearchParams();

  // Quando chega uma categoria pela navegação (ex.: depois de concluir uma OS), aplica.
  useEffect(() => {
    if (params.categoria === 'todos') {
      setCategoria('todos');
    }
  }, [params.categoria, params.ts]);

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