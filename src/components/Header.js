import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ title, subtitle }) {
  return (
    <View style={styles.header}>
      <View style={styles.leftLogo} />
      <View style={styles.titleWrap}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
  leftLogo: { width: 44, height: 44, borderRadius: 10, backgroundColor: '#21ba45', marginRight: 12 },
  titleWrap: { flex: 1 },
  title: { fontSize: 20, fontWeight: '800' },
  subtitle: { color: '#666', marginTop: 2 },
  spacer: { width: 44 }
});
