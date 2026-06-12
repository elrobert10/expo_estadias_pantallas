import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme/design';

export default function PrimaryButton({ title, onPress, style, disabled }) {
  return (
    <TouchableOpacity style={[styles.button, disabled && styles.disabled, style]} onPress={onPress} disabled={disabled}>
      <Text style={[styles.label, disabled && styles.labelDisabled]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.brand,
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: '#fff9f2', fontWeight: '800', letterSpacing: 0.2 },
  disabled: { backgroundColor: '#ddb98c' },
  labelDisabled: { color: 'rgba(255,255,255,0.8)' }
});
