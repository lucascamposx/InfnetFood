import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CardPedido({ pedido }) {
  
  function renderStatus (status, tipo) {
    let cor = '#666';
    let icone = 'checkmark-circle';

    if (tipo === 'atual') {
      cor = '#EA1E2C'; 
      icone = 'time';
    } else if (tipo === 'historico') {
      cor = '#27AE60';
      icone = 'checkmark-circle';
    } else if (tipo === 'cancelado') {
      cor = '#999'; 
      icone = 'close-circle';
    }

    return (
      <View style={styles.statusContainer}>
        <Ionicons name={icone} size={16} color={cor} />
        <Text style={[styles.textoStatus, { color: cor }]}>{status}</Text>
      </View>
    );
  };

  return (
    <View style={styles.cardPedido}>
      <View style={styles.cardHeader}>
        <View style={styles.infoRestaurante}>
          <Image source={{ uri: pedido.imagem }} style={styles.imagemRestaurante} />
          <View>
            <Text style={styles.nomeRestaurante}>{pedido.restaurante}</Text>
            <Text style={styles.dataPedido}>{pedido.data} Pedido #{pedido.id}</Text>
          </View>
        </View>
      </View>

      {renderStatus(pedido.status, pedido.tipoStatus)}

      <View style={styles.cardBody}>
        <Text style={styles.resumoItens} numberOfLines={1}>{pedido.itens}</Text>
        <Text style={styles.valorTotal}>R$ {pedido.total.toFixed(2).replace('.', ',')}</Text>
      </View>

      <View style={styles.cardFooter}>
        {pedido.tipoStatus === 'historico' && (
          <TouchableOpacity style={styles.btnRefazer}>
            <Text style={styles.textoBtnRefazer}>Adicionar ao carrinho</Text>
          </TouchableOpacity>
        )}
        
        {pedido.tipoStatus === 'atual' && (
          <TouchableOpacity style={styles.btnAcompanhar}>
            <Text style={styles.textoBtnAcompanhar}>Acompanhar</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardPedido: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoRestaurante: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imagemRestaurante: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: '#EEE',
  },
  nomeRestaurante: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  dataPedido: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderColor: '#F5F5F5',
  },
  textoStatus: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    justifyContent: 'space-between',
  },
  resumoItens: {
    fontSize: 14,
    color: '#666',
    flex: 1,
    marginRight: 10,
  },
  valorTotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  btnRefazer: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  textoBtnRefazer: {
    color: '#EA1E2C',
    fontSize: 14,
    fontWeight: 'bold',
  },
  btnAcompanhar: {
    backgroundColor: '#EA1E2C',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 4,
  },
  textoBtnAcompanhar: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});