import { View, StyleSheet, FlatList } from 'react-native';
import CardCategoria from '../components/CardCategoria';

const CATEGORIAS = [
  {
    id: '1',
    titulo: 'Restaurantes',
    imagem: 'https://developer.ifood.com.br/images/categories/restaurante.png',
  },
  {
    id: '2',
    titulo: 'Mercado',
    imagem: 'https://developer.ifood.com.br/images/categories/mercado.png',
  },
  {
    id: '3',
    titulo: 'Shopping',
    imagem: 'https://developer.ifood.com.br/images/categories/shopping.png',
  },
  {
    id: '4',
    titulo: 'Farmácia',
    imagem: 'https://developer.ifood.com.br/images/categories/farmacia.png',
  },
  {
    id: '5',
    titulo: 'Pet Shop',
    imagem: 'https://developer.ifood.com.br/images/categories/petshop.png',
  },
  {
    id: '6',
    titulo: 'Bebidas',
    imagem: 'https://cdn-icons-png.flaticon.com/512/4916/4916630.png',
  },
];

export default function HomePage({ navigation }) {
  const renderItem = ({ item }) => (
    <CardCategoria
      titulo={item.titulo}
      imagem={item.imagem}
      onPress={() =>
        navigation.navigate('ProdutosCategoria', { categoriaId: item.id, tituloCategoria: item.titulo})
      }
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.listContainer}>
        <FlatList
          contentContainerStyle={styles.flatListContent}
          data={CATEGORIAS}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  listContainer: {
    marginTop: 70,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flatListContent: {
    paddingHorizontal: 15,
  },
});
