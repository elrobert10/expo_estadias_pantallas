import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

const HERO = {
  green: '#e6f8ef',
  olive: '#eef6e8',
  amber: '#fff7e6',
  sand: '#f7f3eb',
  terracotta: '#fff0ec',
  sea: '#e8f7fb',
  violet: '#f3eefe',
  rose: '#fff0f3',
};

export default function DishCard({ dish, onPress }) {
  const tone = (dish && dish.heroTone) || 'sand';
  const bg = HERO[tone] || '#f7f7f7';

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: '#fff' }]} onPress={() => onPress(dish)}>
      <View style={[styles.colorBand, { backgroundColor: bg }]} />
      <View style={styles.content}>
        {dish.image ? (
          <Image source={{ uri: dish.image }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder} />
        )}
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>{dish.description}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>${dish.price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', borderRadius: 12, marginVertical: 8, overflow: 'hidden', elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6 },
  colorBand: { width: 12 },
  content: { flex: 1, padding: 12, backgroundColor: '#fff' },
  image: { width: '100%', height: 110, borderRadius: 8, marginBottom: 10, backgroundColor: '#eee' },
  imagePlaceholder: { width: '100%', height: 110, borderRadius: 8, marginBottom: 10, backgroundColor: '#f0f0f0' },
  name: { fontSize: 16, fontWeight: '800' },
  desc: { color: '#666', marginTop: 6, fontSize: 13 },
  row: { marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontWeight: '900', color: '#222' }
});
