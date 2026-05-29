import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { OrderProvider } from './src/context/OrderContext';
import WelcomeScreen from './src/screens/WelcomeScreen';
import MenuScreen from './src/screens/MenuScreen';
import CustomizeScreen from './src/screens/CustomizeScreen';
import CartScreen from './src/screens/CartScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';

export default function App() {
  const [route, setRoute] = useState({ name: 'Welcome', params: {} });
  const navigate = (name, params = {}) => setRoute({ name, params });

  return (
    <OrderProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <View style={styles.container}>
            {route.name === 'Welcome' && <WelcomeScreen navigate={navigate} />}
            {route.name === 'Menu' && <MenuScreen navigate={navigate} />}
            {route.name === 'Customize' && <CustomizeScreen navigate={navigate} params={route.params} />}
            {route.name === 'Cart' && <CartScreen navigate={navigate} />}
            {route.name === 'Checkout' && <CheckoutScreen navigate={navigate} />}
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </OrderProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' }
});
