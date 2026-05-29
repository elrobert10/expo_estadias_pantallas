import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PromoCard({ promo }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{promo.title}</Text>
      {promo.subtitle ? <Text style={styles.subtitle}>{promo.subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, backgroundColor: '#21ba45', borderRadius: 12, marginRight: 12, width: 260, justifyContent: 'center' },
  title: { fontWeight: '900', fontSize: 18, color: '#fff' },
  subtitle: { marginTop: 6, color: 'rgba(255,255,255,0.95)' }
});
