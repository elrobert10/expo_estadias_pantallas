import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { OrderProvider } from './src/context/OrderContext';
import WelcomeScreen from './src/screens/WelcomeScreen';
import MenuScreen from './src/screens/MenuScreen';
import CustomizeScreen from './src/screens/CustomizeScreen';
import CartScreen from './src/screens/CartScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';
import { colors } from './src/theme/design';

export default function App() {
  const [route, setRoute] = useState({ name: 'Welcome', params: {} });
  const navigate = (name, params = {}) => setRoute({ name, params });

  return (
    <OrderProvider>
      <SafeAreaProvider>
        <StatusBar style="dark" backgroundColor={colors.background} />
        <SafeAreaView style={styles.container}>
          <View style={styles.backgroundGlowTop} />
          <View style={styles.backgroundGlowBottom} />
          <View style={styles.textureLine} />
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
  container: { flex: 1, backgroundColor: colors.background },
  backgroundGlowTop: {
    position: 'absolute',
    top: -90,
    right: -80,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#8ddf9f',
    opacity: 0.5,
  },
  backgroundGlowBottom: {
    position: 'absolute',
    bottom: -110,
    left: -90,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#c9f0cf',
    opacity: 0.45,
  },
  textureLine: {
    position: 'absolute',
    top: 0,
    left: 24,
    right: 24,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.65)',
  },
});
