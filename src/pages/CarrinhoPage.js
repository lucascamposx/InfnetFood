import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import BtnGoBack from '../components/BtnGoBack';
import CardCarrinho from '../components/CardCarrinho';

export default function CarrinhoPage({ route , navigation}) {
  const { produto, quantidade } = route.params;

  const [carrinhoItems, setCarrinhoItems] = useState([
    {
      produto: produto,
      quantidade: quantidade,
    },
  ]);

  let subtotal = 0;
  carrinhoItems.forEach((item) => {
    subtotal = subtotal + item.produto.preco * item.quantidade;
  });
  const taxaDeEntrega = 6.0;
  const taxaDeServico = 0.99;
  const total = subtotal + taxaDeEntrega + taxaDeServico;

  function aumentarQuantidade(idProduto) {
    setCarrinhoItems((carrinhoAtual) =>
      carrinhoAtual.map((item) => {
        if (item.produto.id === idProduto) {
          return { ...item, quantidade: item.quantidade + 1 };
        }
        return item;
      })
    );
  }
  function diminuirQuantidade(idProduto) {
    setCarrinhoItems((carrinhoAtual) =>
      carrinhoAtual
        .map((item) => {
          if (item.produto.id === idProduto) {
            return { ...item, quantidade: item.quantidade - 1 };
          }
          return item;
        })
        .filter((item) => item.quantidade > 0)
    );
  }

  function limparCarrinho() {
    setCarrinhoItems([]);
  }

  const renderItem = ({ item }) => (
    <CardCarrinho
      produto={item.produto}
      quantidade={item.quantidade}
      aumentarQuantidade={() => aumentarQuantidade(item.produto.id)}
      diminuirQuantidade={() => diminuirQuantidade(item.produto.id)}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerCarrinho}>
        <BtnGoBack />
        <Text style={styles.tituloHeader}>Carrinho</Text>
        <TouchableOpacity onPress={limparCarrinho}>
          <Text style={styles.textoLimpar}>Limpar</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.titulo}>Itens adicionados</Text>
      {carrinhoItems.length === 0 ? (
        <View style={styles.carrinhoVazio}>
          <Text style={styles.textoVazio}>Seu carrinho está vazio.</Text>
        </View>
      ) : (
        <FlatList
          data={carrinhoItems}
          renderItem={renderItem}
          keyExtractor={(item) => item.produto.id}
          showsVerticalScrollIndicator={false}
        />
      )}

      {carrinhoItems.length !== 0 && (
        <View>
          <Text style={styles.tituloResumo}>Resumo de valores</Text>

          <View style={styles.rowTotal}>
            <Text style={styles.textoResumo}>Subtotal</Text>
            <Text style={styles.valorResumo}>
              R$ {subtotal.toFixed(2).replace('.', ',')}
            </Text>
          </View>

          <View style={styles.rowTotal}>
            <Text style={styles.textoResumo}>Taxa de entrega</Text>
            <Text style={styles.valorResumo}>
              R$ {taxaDeEntrega.toFixed(2).replace('.', ',')}
            </Text>
          </View>

          <View style={styles.rowTotal}>
            <Text style={styles.textoResumo}>Taxa de serviço</Text>
            <Text style={styles.valorResumo}>
              R$ {taxaDeServico.toFixed(2).replace('.', ',')}
            </Text>
          </View>

          <View style={[styles.rowTotal, styles.rowTotalFinal]}>
            <Text style={styles.textoTotalFinal}>Total</Text>
            <Text style={styles.valorTotalFinal}>
              R$ {total.toFixed(2).replace('.', ',')}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.btnContinuar}
            onPress={() =>
              navigation.navigate('Checkout', {
                subtotal: subtotal,
                taxaDeEntrega: taxaDeEntrega,
                taxaDeServico: taxaDeServico,
                total: total,
              })
            }>
            <Text style={styles.textoBtnContinuar}>Continuar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  headerCarrinho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  tituloHeader: {
    fontSize: 18,
    fontWeight: 500,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 500,
  },
  textoLimpar: {
    color: '#EA1E2C',
    fontSize: 16,
    fontWeight: 'bold',
  },
  carrinhoVazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoVazio: {
    fontSize: 16,
    color: '#666',
  },
  tituloResumo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  rowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  textoResumo: {
    color: '#666',
    fontSize: 14,
  },
  valorResumo: {
    color: '#666',
    fontSize: 16,
  },
  textoTotalFinal: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  valorTotalFinal: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#EA1E2C',
  },
  btnContinuar: {
    backgroundColor: '#EA1E2C',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  textoBtnContinuar: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
