import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardCarrinho({ produto, quantidade, aumentarQuantidade, diminuirQuantidade }) {
  const precoFinal = quantidade * produto.preco
  
  return (
    <View style={styles.cardContainer}>

      <Image source={{ uri: produto.imagem }} style={styles.imagem} />

      <View style={styles.infoContainer}>
        <Text style={styles.titulo} numberOfLines={1}>
          {produto.nome}
        </Text>
        <Text style={styles.descricao} numberOfLines={2}>
          {produto.descricao}
        </Text>
        <Text style={styles.preco}>
          R$ {precoFinal.toFixed(2).replace('.', ',')}
        </Text>
      </View>

      <View style={styles.controleQuantidade}>
        
        <TouchableOpacity style={styles.btnQuantidade} onPress={diminuirQuantidade}>
          {quantidade === 1 ? (
            <Ionicons name="trash-outline" size={18} color="#EA1E2C" />
          ) : (
            <Text style={styles.textoBtnQuantidade}>-</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.quantidade}>{quantidade}</Text>

        <TouchableOpacity style={styles.btnQuantidade} onPress={aumentarQuantidade}>
          <Text style={styles.textoBtnQuantidade}>+</Text>
        </TouchableOpacity>
        
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  imagem: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },
  infoContainer: {
    flex: 1, 
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  descricao: {
    fontSize: 12,
    color: '#777',
    marginBottom: 5,
  },
  preco: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  controleQuantidade: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    borderRadius: 5,
    paddingHorizontal: 5,
    height: 35,
  },
  btnQuantidade: {
    width: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBtnQuantidade: {
    fontSize: 18,
    color: '#EA1E2C', 
    fontWeight: 'bold',
  },
  quantidade: {
    fontSize: 14,
    fontWeight: 'bold',
    minWidth: 20,
    textAlign: 'center',
  },
});