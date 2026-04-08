import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import BtnGoBack from '../components/BtnGoBack';

export default function DetalhesProduto({ route, navigation }) {
  const { produto } = route.params;
  const [quantidade, setQuantidade] = useState(1);
  const precoFinal = quantidade * produto.preco

  function somarQuantidade() {
    setQuantidade((quantidade + 1));
  }

  function subtrairQuantidade() {
    if (quantidade != 1) {
      setQuantidade((quantidade - 1));
    }
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: produto.imagem }} style={styles.imagem} />
      <View style={styles.containerGoBack}>
        <BtnGoBack />
      </View>
      <View style={styles.infoProduto}>
        <View>
          <Text style={styles.nome}>{produto.nome}</Text>
          <Text style={styles.loja}>{produto.loja}</Text>
          <Text style={styles.descricao}>{produto.descricao}</Text>
        </View>

        <View style={styles.containerBotoes}>
          <View style={styles.containerSetQuantidade}>
            <TouchableOpacity onPress={() => subtrairQuantidade()}>
              <Text style={styles.iconSetQntd}>-</Text>
            </TouchableOpacity>

            <Text style={styles.quantidade}>{quantidade}</Text>

            <TouchableOpacity onPress={() => somarQuantidade()}>
              <Text style={styles.iconSetQntd}>+</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.btnAdd}
            onPress={() =>
              navigation.navigate('CarrinhoPage', {
                produto: produto,
                quantidade: quantidade,
              })
            }>
            <Text style={styles.preco}>Adicionar</Text>
            <Text style={styles.preco}>
              R$ {precoFinal.toFixed(2).replace('.', ',')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  imagem: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  containerGoBack: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  infoProduto: {
    flex: 1,
    backgroundColor: '#FFF',
    width: '100%',
    borderTopRightRadius: 25,
    borderTopLeftRadius: 25,
    paddingTop: 25,
    paddingBottom: 15,
    paddingHorizontal: 20,
    marginTop: -30,
    justifyContent: 'space-between',
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  loja: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  descricao: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  containerBotoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 30,
  },
  containerSetQuantidade: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  iconSetQntd: {
    fontSize: 40,
    fontWeight: '300',
    color: '#EA1E2C',
  },
  quantidade: {
    fontSize: 20,
  },
  btnAdd: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EA1E2C',
    padding: 15,
    borderRadius: 5,
  },
  preco: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
  },
});
