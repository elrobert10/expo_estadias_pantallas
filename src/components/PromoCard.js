import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing } from '../theme/design';

export default function PromoCard({ promo }) {
  return (
    <View style={styles.card}>
      <View style={styles.ribbon} />
      <Text style={styles.title}>{promo.title}</Text>
      {promo.subtitle ? <Text style={styles.subtitle}>{promo.subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    backgroundColor: colors.brand,
    borderRadius: radius.lg,
    marginRight: 12,
    width: 270,
    justifyContent: 'center',
    overflow: 'hidden',
    ...shadows.medium,
  },
  ribbon: {
    position: 'absolute',
    top: -42,
    right: -32,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  title: { fontWeight: '900', fontSize: 18, color: '#fff9f2' },
  subtitle: { marginTop: spacing.xs, color: 'rgba(255,255,255,0.92)', lineHeight: 18 }
});
