import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function PerfilPage({ navigation }) {
  const usuarioLogado = {
    nome: 'Lucas Campos',
    email: 'lucas.campos@email.com',
    avatar: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png', 
  };

const opcoesMenu = [
    { id: '1', titulo: 'Meus Dados', icone: 'person-outline', rota: null },
    { id: '2', titulo: 'Configurações do App', icone: 'settings-outline', rota: null },
    { id: '3', titulo: 'Cupons', icone: 'ticket-outline', rota: null },
    { id: '4', titulo: 'Favoritos', icone: 'heart-outline', rota: null },
    { id: '5', titulo: 'Formas de Pagamento', icone: 'card-outline', rota: null },
    { id: '6', titulo: 'Endereços', icone: 'location-outline', rota: null },
    { id: '7', titulo: 'Ajuda', icone: 'help-circle-outline', rota: null },
  ];

  function lidarComCliqueMenu(rota) {
    if (rota) {
      navigation.navigate(rota); 
    }
  }
  return (
    <View style={styles.container}>
      <View style={styles.userInfo}>
        <Image source={{ uri: usuarioLogado.avatar }} style={styles.avatar} />
        <View>
          <Text style={styles.nomeUsuario}>{usuarioLogado.nome}</Text>
          <Text style={styles.emailUsuario}>{usuarioLogado.email}</Text>
        </View>
      </View>

      <View>
        {opcoesMenu.map((opcao) => (
          <TouchableOpacity key={opcao.id} style={styles.itemMenu} onPress={() => lidarComCliqueMenu(opcao.rota)}>
            <View style={styles.iconeMenuEsquerda}>
              <Ionicons name={opcao.icone} size={24} color="#333" />
              <Text style={styles.textoMenu}>{opcao.titulo}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#CCC" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderColor: '#EEE',
    marginTop: 70,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
  },
  nomeUsuario: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  emailUsuario: {
    fontSize: 14,
    color: '#666',
  },
  itemMenu: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: '#EEE',
  },
  iconeMenuEsquerda: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textoMenu: {
    fontSize: 16,
    color: '#333',
    marginLeft: 15,
  },
});
