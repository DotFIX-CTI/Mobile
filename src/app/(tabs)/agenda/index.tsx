import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import CategoryFilter, { type Categoria } from '@/components/CategoryFilter';
import OrderCard, { type Ordem } from '@/components/OrderCard';
import OrderCounter from '@/components/OrderCounter';
import SearchBar from '@/components/SearchBar';
import { Brand } from '@/constants/theme';

// Dados de teste: depois virão da API.
const ORDENS: Ordem[] = [
  { id: '9482', titulo: 'Link Dedicado 10Gbps', data: '07/03/26', cliente: 'TechHub Soluções S/A', endereco: 'Av. Paulista, 1000 - Bela Vista, SP', hora: '09:20', distancia: '12Km', status: 'agendados' },
  { id: '9483', titulo: 'Instalação de Rack', data: '07/03/26', cliente: 'Nova Era Telecom', endereco: 'Rua Augusta, 500 - Consolação, SP', hora: '11:00', distancia: '8Km', status: 'agendados' },
  { id: '9470', titulo: 'Manutenção de Switch', data: '05/03/26', cliente: 'Grupo Alfa', endereco: 'Av. Brasil, 200 - Jardins, SP', hora: '14:30', distancia: '5Km', status: 'anteriores' },
  { id: '9488', titulo: 'Troca de Roteador', data: '08/03/26', cliente: 'Clínica Vida', endereco: 'Rua Oscar Freire, 90 - Pinheiros, SP', hora: '10:15', distancia: '15Km', status: 'em execucao' },
  { id: '9465', titulo: 'Cabeamento Estruturado', data: '04/03/26', cliente: 'Escritório Prisma', endereco: 'Av. Faria Lima, 3000 - Itaim, SP', hora: '08:00', distancia: '20Km', status: 'atrasados' },
];

export default function AgendaScreen() {
  const params = useLocalSearchParams<{ categoria?: string; ts?: string }>();
  const [search, setSearch] = useState('');
  const [categoria, setCategoria] = useState<Categoria>('agendados');

  // Aplica a categoria enviada pela navegação (ex.: depois de concluir uma OS).
  useEffect(() => {
    if (params.categoria === 'todos') {
      setCategoria('todos');
    }
  }, [params.categoria, params.ts]);

  // 1) filtra pela categoria, 2) filtra pelo texto da busca.
  const termo = search.trim().toLowerCase();
  const ordensFiltradas = ORDENS.filter((o) => {
    const daCategoria = categoria === 'todos' || o.status === categoria;
    const daBusca =
      termo === '' ||
      o.cliente.toLowerCase().includes(termo) ||
      o.titulo.toLowerCase().includes(termo) ||
      `fix-${o.id}`.includes(termo);
    return daCategoria && daBusca;
  });



  return (
    <View style={styles.container}>
      <SearchBar value={search} onChangeText={setSearch} />

      <OrderCounter count={ordensFiltradas.length} />

      <CategoryFilter selected={categoria} onSelect={setCategoria} />

      <FlatList
        data={ordensFiltradas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <OrderCard ordem={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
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
  list: {
    gap: 16,         // espaço entre os cards
    paddingBottom: 24,
  },
});