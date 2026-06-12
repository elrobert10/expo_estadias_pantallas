import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { useOrder } from '../context/OrderContext';
import { colors, radius, shadows } from '../theme/design';

export default function CartFab({ onPress }) {
  const { cartCount } = useOrder();
  if (!onPress) onPress = () => {};

  return (
    <TouchableOpacity style={styles.fab} onPress={onPress}>
      <Text style={styles.icon}>🛒</Text>
      {cartCount > 0 && (
        <View style={styles.badge}><Text style={styles.badgeText}>{cartCount}</Text></View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 28,
    backgroundColor: colors.brand,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.medium,
  },
  icon: { color: '#fff', fontSize: 21 },
  badge: {
    position: 'absolute',
    top: -7,
    right: -6,
    backgroundColor: colors.surfaceStrong,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: { color: colors.text, fontWeight: '900', fontSize: 12 }
});
