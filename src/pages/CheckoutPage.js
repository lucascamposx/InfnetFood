import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BtnGoBack from '../components/BtnGoBack';

export default function CheckoutPage({ route, navigation }) {
  const { subtotal, taxaDeEntrega, taxaDeServico, total } = route.params;

  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [metodoPagamento, setMetodoPagamento] = useState('Cartão de Crédito');

  const buscarCep = async (textoDigitado) => {
    setCep(textoDigitado);

    const cepLimpo = textoDigitado.replace(/[^0-9]/g, '');

    if (cepLimpo.length == 8) {
      try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const dados = await resposta.json();

        if (dados.erro) {
          Alert.alert('Erro', 'CEP inexistente.');
          return;
        }

        setEndereco(dados.logradouro);
        setBairro(dados.bairro);
        setCidade(dados.localidade);
      } catch (error) {
        Alert.alert('Erro', 'Houve um problema ao buscar o CEP');
      }
    }
  };

  function finalizarPedido() {
    if (!endereco.trim() || !bairro.trim() || !cidade.trim()) {
      Alert.alert(
        'Erro',
        'Por favor, informe o endereço e o bairro para entrega.'
      );
      return;
    }

    Alert.alert(
      'Pedido Confirmado!',
      `Seu pedido de R$ ${total.toFixed(2).replace('.', ',')} foi enviado.`,
      [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BtnGoBack />
        <Text style={styles.tituloHeader}>Finalizar Pedido</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>
        <Text style={styles.tituloSecao}>Onde entregar?</Text>
        <View style={styles.card}>
          <Text style={styles.label}>CEP</Text>
          <TextInput
            style={styles.input}
            value={cep}
            onChangeText={buscarCep}
            placeholder="Ex: 56540000"
            maxLength={9}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Endereço</Text>
          <TextInput
            style={styles.input}
            value={endereco}
            onChangeText={setEndereco}
            placeholder="Ex: Rua das Flores, 123"
          />

          <Text style={styles.label}>Bairro</Text>
          <TextInput
            style={styles.input}
            value={bairro}
            onChangeText={setBairro}
            placeholder="Ex: Centro"
          />

          <Text style={styles.label}>Cidade</Text>
          <TextInput
            style={styles.input}
            value={cidade}
            onChangeText={setCidade}
            placeholder="Ex: Sao Paulo"
          />
        </View>

        <Text style={styles.tituloSecao}>Forma de Pagamento</Text>
        <View style={styles.card}>
          <TouchableOpacity
            style={styles.rowPagamento}
            onPress={() => setMetodoPagamento('Cartão de Crédito')}>
            <Ionicons
              name={
                metodoPagamento === 'Cartão de Crédito'
                  ? 'radio-button-on'
                  : 'radio-button-off'
              }
              size={20}
              color="#EA1E2C"
            />
            <Text style={styles.textoPagamento}>Cartão de Crédito</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.rowPagamento}
            onPress={() => setMetodoPagamento('Pix')}>
            <Ionicons
              name={
                metodoPagamento === 'Pix'
                  ? 'radio-button-on'
                  : 'radio-button-off'
              }
              size={20}
              color="#EA1E2C"
            />
            <Text style={styles.textoPagamento}>Pix</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.rowPagamento}
            onPress={() => setMetodoPagamento('Dinheiro')}>
            <Ionicons
              name={
                metodoPagamento === 'Dinheiro'
                  ? 'radio-button-on'
                  : 'radio-button-off'
              }
              size={20}
              color="#EA1E2C"
            />
            <Text style={styles.textoPagamento}>Dinheiro</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.tituloSecao}>Resumo do Valor</Text>
        <View style={styles.cardResumo}>
          <View style={styles.linhaResumo}>
            <Text>Subtotal</Text>
            <Text>R$ {subtotal.toFixed(2).replace('.', ',')}</Text>
          </View>
          <View style={styles.linhaResumo}>
            <Text>Taxas (Entrega + Serviço)</Text>
            <Text>
              R$ {(taxaDeEntrega + taxaDeServico).toFixed(2).replace('.', ',')}
            </Text>
          </View>
          <View style={[styles.linhaResumo, { marginTop: 10 }]}>
            <Text style={styles.totalTexto}>Total a pagar</Text>
            <Text style={styles.totalValor}>
              R$ {total.toFixed(2).replace('.', ',')}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.btnFinalizar} onPress={finalizarPedido}>
          <Text style={styles.textoBtnFinalizar}>Confirmar e Pagar</Text>
        </TouchableOpacity>
      </ScrollView>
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
  },
  content: {
    padding: 15,
  },
  tituloSecao: {
    fontSize: 14,
    marginTop: 20,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  label: {
    fontSize: 12,
    color: '#888',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#F5F5F5',
    height: 40,
    borderRadius: 5,
    paddingHorizontal: 10,
    fontSize: 14,
  },
  rowPagamento: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  textoPagamento: {
    marginLeft: 10,
    fontSize: 15,
  },
  cardResumo: {
    padding: 15,
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
  },
  linhaResumo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  totalTexto: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  totalValor: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#EA1E2C',
  },
  btnFinalizar: {
    backgroundColor: '#EA1E2C',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
  textoBtnFinalizar: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
