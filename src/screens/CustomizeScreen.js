import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { useOrder } from '../context/OrderContext';
import Header from '../components/Header';
import { colors, radius, shadows, spacing } from '../theme/design';

export default function CustomizeScreen({ navigate, params }) {
  const { dish } = params || {};
  const { addItem } = useOrder();
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState({});

  const computeOptionsTotal = () => {
    if (!dish || !dish.options) return 0;
    let total = 0;
    for (const group of dish.options) {
      const sel = selectedOptions[group.id];
      if (!sel) continue;
      if (group.type === 'single') {
        const choice = group.choices.find(c => c.id === sel);
        if (choice && choice.price) total += choice.price;
      } else if (group.type === 'multiple') {
        for (const cid of sel) {
          const choice = group.choices.find(c => c.id === cid);
          if (choice && choice.price) total += choice.price;
        }
      }
    }
    return total;
  };

  const optionsTotal = useMemo(computeOptionsTotal, [selectedOptions, dish]);

  if (!dish) return <View style={styles.center}><Text>No hay platillo seleccionado</Text></View>;

  return (
    <View style={styles.container}>
      <Header title={dish.name} subtitle={dish.description} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} showsHorizontalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <Text style={styles.kicker}>Personalización</Text>
          <Text style={styles.title}>{dish.name}</Text>
          <Text style={styles.desc}>{dish.description}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>${dish.price}</Text>
            <Text style={styles.priceHint}>Base del platillo</Text>
          </View>
        </View>

        {dish.options && (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Ajusta tu pedido</Text>
            {dish.options.map((group) => (
              <View key={group.id} style={styles.optionGroup}>
                <Text style={styles.groupTitle}>{group.title}</Text>
                <View style={styles.optionWrap}>
                  {group.choices.map((choice) => {
                    const selected = group.type === 'single'
                      ? selectedOptions[group.id] === choice.id
                      : Array.isArray(selectedOptions[group.id]) && selectedOptions[group.id].includes(choice.id);

                    return (
                      <TouchableOpacity key={choice.id} style={[styles.option, selected && styles.optionActive]} onPress={() => {
                        if (group.type === 'single') {
                          setSelectedOptions((s) => ({ ...s, [group.id]: choice.id }));
                        } else {
                          setSelectedOptions((s) => {
                            const cur = Array.isArray(s[group.id]) ? s[group.id].slice() : [];
                            const idx = cur.indexOf(choice.id);
                            if (idx >= 0) cur.splice(idx, 1); else cur.push(choice.id);
                            return { ...s, [group.id]: cur };
                          });
                        }
                      }}>
                        <Text style={[styles.optionLabel, selected && styles.optionLabelActive]}>{choice.label}{choice.price ? ` (+$${choice.price})` : ''}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Cantidad</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity style={styles.qty} onPress={() => setQuantity(Math.max(1, quantity - 1))}><Text style={styles.qtyLabel}>-</Text></TouchableOpacity>
            <View style={[styles.qty, styles.qtyValue]}><Text style={styles.qtyText}>{quantity}</Text></View>
            <TouchableOpacity style={styles.qty} onPress={() => setQuantity(quantity + 1)}><Text style={styles.qtyLabel}>+</Text></TouchableOpacity>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal opciones</Text>
            <Text style={styles.totalValue}>${optionsTotal}</Text>
          </View>
          <View style={styles.totalRowStrong}>
            <Text style={styles.totalLabelStrong}>Total</Text>
            <Text style={styles.totalValueStrong}>${(dish.price + optionsTotal) * quantity}</Text>
          </View>
          <View style={{ marginTop: 12 }}>
            <PrimaryButton title="Agregar al carrito" onPress={() => { addItem({ dish, quantity, options: selectedOptions, optionsTotal }, optionsTotal); navigate('Cart'); }} />
          </View>
          <View style={{ marginTop: 8 }}>
            <PrimaryButton title="Volver al menú" onPress={() => navigate('Menu')} style={{ backgroundColor: '#eee2d4' }} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16, paddingBottom: 28 },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  kicker: { color: colors.accent, fontSize: 11, fontWeight: '900', letterSpacing: 0.8, textTransform: 'uppercase' },
  title: { fontSize: 24, fontWeight: '900', color: colors.text, marginTop: 6 },
  desc: { color: colors.muted, marginTop: 8, lineHeight: 21 },
  priceRow: { marginTop: 14, flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  price: { fontSize: 22, fontWeight: '900', color: colors.brandDark },
  priceHint: { color: colors.muted, fontWeight: '700', fontSize: 12 },
  sectionCard: {
    marginTop: 14,
    backgroundColor: colors.surfaceStrong,
    borderRadius: radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  sectionTitle: { fontSize: 16, fontWeight: '900', color: colors.text },
  optionGroup: { marginTop: 14 },
  groupTitle: { fontWeight: '800', marginBottom: 8, color: colors.text },
  optionWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#f4ece1',
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionActive: { backgroundColor: colors.brand, borderColor: colors.brand },
  optionLabel: { color: colors.text, fontWeight: '700' },
  optionLabelActive: { color: '#fff', fontWeight: '800' },
  qtyRow: { flexDirection: 'row', marginTop: 12 },
  qty: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#f4ece1',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyValue: { flex: 1, marginRight: 0, backgroundColor: colors.surface },
  qtyLabel: { fontSize: 20, fontWeight: '900', color: colors.text },
  qtyText: { fontSize: 18, fontWeight: '900', color: colors.text },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalRowStrong: { marginTop: spacing.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { color: colors.muted, fontWeight: '700' },
  totalValue: { color: colors.text, fontWeight: '800' },
  totalLabelStrong: { color: colors.text, fontWeight: '900', fontSize: 15 },
  totalValueStrong: { color: colors.brandDark, fontWeight: '900', fontSize: 18 },
});
