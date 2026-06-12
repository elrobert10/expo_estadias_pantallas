import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing } from '../theme/design';

export default function Header({ title, subtitle }) {
  return (
    <View style={styles.header}>
      <View style={styles.leftLogo}>
        <Text style={styles.logoText}>TC</Text>
      </View>
      <View style={styles.titleWrap}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Kiosco</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    ...shadows.soft,
  },
  leftLogo: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.brand,
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: { color: '#fff', fontWeight: '900', fontSize: 16, letterSpacing: 0.5 },
  titleWrap: { flex: 1 },
  title: { fontSize: 20, fontWeight: '900', color: colors.text },
  subtitle: { color: colors.muted, marginTop: 2, fontSize: 13 },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.brandSoft,
    borderWidth: 1,
    borderColor: '#f3c88a',
  },
  badgeText: { color: colors.brandDark, fontWeight: '800', fontSize: 12 },
});
