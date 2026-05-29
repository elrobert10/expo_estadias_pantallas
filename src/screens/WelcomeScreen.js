import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function WelcomeScreen({ navigate }) {
  return (
    <View style={styles.center}>
      <Text style={styles.title}>Taquería Tradición</Text>
      <Text style={styles.subtitle}>Kiosco de autoservicio</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigate('Menu')}>
        <Text style={styles.buttonText}>Entrar al Menú</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: '800' },
  subtitle: { fontSize: 16, color: '#666', marginTop: 6 },
  button: { marginTop: 24, backgroundColor: '#21ba45', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: '700' }
});
