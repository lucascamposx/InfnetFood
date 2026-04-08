import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';

import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import ProdutosCategoria from '../pages/ProdutosCategoriaPage';
import DetalhesProduto from '../pages/DetalhesProduto';
import CarrinhoPage from '../pages/CarrinhoPage';
import PerfilPage from '../pages/PerfilPage';
import PedidosPage from '../pages/PedidosPage';
import CheckoutPage from '../pages/CheckoutPage';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Home"
        component={HomePage}
        options={{ title: 'Pagina Inicial' }}
      />
      <Stack.Screen
        name="ProdutosCategoria"
        component={ProdutosCategoria}
        options={{ title: 'ProdutosCategoria' }}
      />
      <Stack.Screen
        name="DetalhesProduto"
        component={DetalhesProduto}
        options={{ title: 'DetalhesProduto' }}
      />
      <Stack.Screen
        name="CarrinhoPage"
        component={CarrinhoPage}
        options={{ title: 'CarrinhoPage' }}
      />
      <Stack.Screen
        name="Checkout"
        component={CheckoutPage}
        options={{ title: 'Checkout' }}
      />
    </Stack.Navigator>
  );
}

function PerfilStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Perfil"
        component={PerfilPage}
        options={{ title: 'Perfil' }}
      />
    </Stack.Navigator>
  );
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'PerfilTab') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'PedidosTab') {
            iconName = focused ? 'receipt' : 'receipt-outline';} 
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#000',
        headerShown: false,
      })}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ title: 'Início' }}
      />
      <Tab.Screen
        name="PedidosTab"
        component={PedidosPage}
        options={{ title: 'Pedidos' }}
      />
      <Tab.Screen
        name="PerfilTab"
        component={PerfilStack}
        options={{ title: 'Perfil' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const [estaLogado, setEstaLogado] = useState(false);

  return (
    <NavigationContainer>
    
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {estaLogado === false ? (
          // AREA PUBLICA
          <Stack.Screen name="Login">
            {() => <LoginPage fazerLogin={() => setEstaLogado(true)} />}
          </Stack.Screen>
        ) : (
          // AREA LOGADA
          <Stack.Screen name="MainApp" component={TabNavigator} />
        )}

      </Stack.Navigator>
    </NavigationContainer>
  );
}
