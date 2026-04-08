import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function BtnGoBack() {
  const navigation = useNavigation();

  return (
    <TouchableOpacity 
      style={styles.botaoVoltar} 
      onPress={() => navigation.goBack()}
    >
      <Ionicons name="chevron-back" size={28} color="#EA1E2C" /> 
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botaoVoltar: {
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 50,
  },
});