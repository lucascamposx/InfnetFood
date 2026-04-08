import { Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function CardCategoria({ titulo, imagem, onPress }) {
  return (
    <TouchableOpacity style={styles.cardCategoria} onPress={onPress}>
      <Image
        source={{ uri: imagem }}
        style={styles.imgCategoria}
      />
      <Text style={styles.tituloCategoria}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardCategoria: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
    backgroundColor: '#EEE',
    borderRadius: 10,
    height: 75,
    width: 75,
    margin: 5,
  },
  imgCategoria: {
    height: 50,
    width: 50,
  },
  tituloCategoria: {
    fontSize: 10,
    marginTop: 2,
  }
});