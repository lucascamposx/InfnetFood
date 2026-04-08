import { useState } from 'react';
import { Text, View, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';

const Login = [
  {
    usuario: "lucas",
    login: "email@gmail.com",
    senha: "senha123"
  }
];

export default function LoginPage({ navigation, fazerLogin }) {
  const [email, setEmail] = useState('email@gmail.com');
  const [senha, setSenha] = useState('senha123');

  function RealizarLogin(){
    if(!email){
      Alert.alert('Por favor, preencha o campo de E-mail.');
      return;
    }
    if(!senha){
      Alert.alert('Por favor, preencha o campo de senha.');
      return;
    }

    const usuarioValido = Login.find(user => user.login === email && user.senha === senha);

    if (usuarioValido) {
      // navigation.navigate('MainApp');
      fazerLogin()
    } else {
      Alert.alert('Erro', 'E-mail ou senha inválidos.');
    }
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>InfnetFood</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="E-mail"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry={true}
          value={senha}
          onChangeText={setSenha}
        />
      </View>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() =>  RealizarLogin()} 
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#EA1E2C',
    marginBottom: 40,
  },
  inputContainer: {
    width: '100%',
  },
  input: {
    backgroundColor: '#FFF',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#EA1E2C',
    marginTop: 20,
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
});