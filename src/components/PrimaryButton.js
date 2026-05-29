import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function PrimaryButton({ title, onPress, style, disabled }) {
  return (
    <TouchableOpacity style={[styles.button, disabled && styles.disabled, style]} onPress={onPress} disabled={disabled}>
      <Text style={[styles.label, disabled && styles.labelDisabled]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: '#21ba45', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  label: { color: '#000', fontWeight: '700' },
  disabled: { backgroundColor: '#a8d6b3' },
  labelDisabled: { color: '#6b6b6b' }
});
