import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { colors, radius, shadows, spacing } from '../theme/design';

const HERO = {
  green: '#d9f3ea',
  olive: '#eef6e8',
  amber: '#fde6c8',
  sand: '#f7efe4',
  terracotta: '#ffe4d7',
  sea: '#dff2f7',
  violet: '#efe3fb',
  rose: '#fde4ec',
};

export default function DishCard({ dish, onPress }) {
  const tone = (dish && dish.heroTone) || 'sand';
  const bg = HERO[tone] || colors.brandSoft;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(dish)} activeOpacity={0.9}>
      <View style={[styles.colorBand, { backgroundColor: bg }]} />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={[styles.pill, { backgroundColor: bg }]}>
            <Text style={styles.pillText}>{dish.categoryId === 'food' ? 'Favorito' : 'Bebida'}</Text>
          </View>
          <Text style={styles.chev}>›</Text>
        </View>
        {dish.image ? (
          <Image source={{ uri: dish.image }} style={styles.image} />
        ) : (
          <View style={[styles.imagePlaceholder, { backgroundColor: bg }]}>
            <Text style={styles.placeholderText}>{dish.name.slice(0, 1)}</Text>
          </View>
        )}
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>{dish.description}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>${dish.price}</Text>
          <Text style={styles.tapHint}>Ver detalle</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: radius.lg,
    marginVertical: 8,
    overflow: 'hidden',
    backgroundColor: colors.surfaceStrong,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  colorBand: { width: 12 },
  content: { flex: 1, padding: 12, backgroundColor: colors.surfaceStrong },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.xs },
  pill: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  pillText: { fontSize: 11, fontWeight: '800', color: colors.text },
  chev: { color: colors.muted, fontSize: 24, lineHeight: 24, fontWeight: '300' },
  image: { width: '100%', height: 110, borderRadius: 12, marginBottom: 10, backgroundColor: '#eee' },
  imagePlaceholder: {
    width: '100%',
    height: 110,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: { fontSize: 34, fontWeight: '900', color: 'rgba(31,26,22,0.26)' },
  name: { fontSize: 16, fontWeight: '900', color: colors.text },
  desc: { color: colors.muted, marginTop: 6, fontSize: 13, lineHeight: 18 },
  row: { marginTop: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontWeight: '900', color: colors.brandDark, fontSize: 16 },
  tapHint: { color: colors.accent, fontWeight: '800', fontSize: 12 }
});
