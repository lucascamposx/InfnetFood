import { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import BtnGoBack from '../components/BtnGoBack';
import CardPedido from '../components/CardPedido'; // Importando o novo componente!

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState([
    {
      id: '1001',
      restaurante: 'Hamburgueria do Bairro',
      imagem: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png',
      data: 'Hoje, 19:45',
      itens: '1x X-Bacon Artesanal, 1x Coca-Cola',
      total: 45.90,
      status: 'Em andamento',
      tipoStatus: 'atual',
    },
    {
      id: '1002',
      restaurante: 'Pizzaria Bella Napoli',
      imagem: 'https://cdn-icons-png.flaticon.com/512/3132/3132693.png',
      data: '05 Abr 2026, 20:30',
      itens: '1x Pizza Calabresa Grande',
      total: 65.00,
      status: 'Entregue',
      tipoStatus: 'historico',
    },
    {
      id: '1003',
      restaurante: 'Sushi House',
      imagem: 'https://cdn-icons-png.flaticon.com/512/2254/2254504.png',
      data: '02 Abr 2026, 19:00',
      itens: '1x Combo Salmão 30 peças',
      total: 89.90,
      status: 'Cancelado',
      tipoStatus: 'cancelado',
    },
  ]);

  const renderItem = ({ item }) => (
    <CardPedido pedido={item} />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BtnGoBack />
        <Text style={styles.tituloHeader}>Meus Pedidos</Text>
      </View>

      <FlatList
        data={pedidos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listaContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF', 
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 50,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderColor: '#EEE',
  },
  tituloHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  listaContainer: {
    padding: 15,
    paddingBottom: 30,
  },
});