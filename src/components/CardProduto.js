import {View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function CardProduto({ produto, onPress }) {
  return (
    <TouchableOpacity style={styles.cardProduto} onPress={onPress}>
      <Image source={{ uri: produto.imagem }} style={styles.imagem} />
      <View style={styles.infoProduto}>
        <Text style={styles.nome}>{produto.nome}</Text>
        <Text style={styles.loja}>{produto.loja}</Text>
        <Text style={styles.descricao} numberOfLines={2}>
          {produto.descricao}
        </Text>
        <Text style={styles.preco}>
          R$ {produto.preco.toFixed(2).replace('.', ',')}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardProduto: {
    flexDirection: 'row',
    marginBottom: 15,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#eee',
    padding: 10,
    alignItems: 'center',
  },
  imagem: {
    width: 100,
    height: 100,
    marginRight: 15,
    borderRadius: 10,
  },
  infoProduto: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  loja: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  descricao: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  preco: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EA1E2C',
  },
});