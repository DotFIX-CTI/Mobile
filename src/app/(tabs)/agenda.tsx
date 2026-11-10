import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import SearchBar from '@/components/SearchBar';
import { Brand } from '@/constants/theme';

export default function AgendaScreen() {
  // O texto da busca vive na tela, pois depois ele vai filtrar a lista.
  const [search, setSearch] = useState('');

  return (
    <View style={styles.container}>
      <SearchBar
        value={search}
        onChangeText={setSearch}
        onFilterPress={() => console.log('Toquei nos filtros')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Brand.background,
    paddingHorizontal: 20, // margem lateral, como no design
    paddingTop: 16,
  },
});