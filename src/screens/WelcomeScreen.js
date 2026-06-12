import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { colors, radius, shadows, spacing } from '../theme/design';

export default function WelcomeScreen({ navigate }) {
  return (
    <View style={styles.screen}>
      <View style={styles.heroCard}>
        <View style={styles.brandRow}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>EC</Text>
          </View>
          <View style={styles.brandCopy}>
            <Text style={styles.kicker}>Kiosco</Text>
            <Text style={styles.title}>EasyChef</Text>
          </View>
        </View>

        <View style={styles.buttonSpacing}>
          <PrimaryButton title="Entrar al menú" onPress={() => navigate('Menu')} />
        </View>

        <Text style={styles.footerText}>Diseño pensado para tablet o pantalla de mostrador.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  heroCard: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 22,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.medium,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  logoText: { color: '#fff', fontSize: 18, fontWeight: '900' },
  brandCopy: { flex: 1 },
  kicker: { color: colors.accent, fontWeight: '800', letterSpacing: 0.8, textTransform: 'uppercase', fontSize: 11 },
  title: { fontSize: 30, fontWeight: '900', color: colors.text, marginTop: 4, lineHeight: 34 },
  subtitle: { fontSize: 16, color: colors.muted, marginTop: 14, lineHeight: 24 },
  buttonSpacing: { marginTop: 22 },
  statsRow: { flexDirection: 'row', marginTop: 18 },
  statCard: {
    flex: 1,
    backgroundColor: colors.surfaceStrong,
    borderRadius: radius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 10,
  },
  statValue: { fontSize: 18, fontWeight: '900', color: colors.brandDark },
  statLabel: { color: colors.muted, marginTop: 4, fontSize: 12 },
  footerText: { marginTop: 14, color: colors.muted, fontSize: 12, textAlign: 'center' }
});
