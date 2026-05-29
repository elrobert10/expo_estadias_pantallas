import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import { useOrder } from '../context/OrderContext';
import Header from '../components/Header';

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
      <View style={{ padding: 16 }}>
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.desc}>{dish.description}</Text>
      <Text style={styles.price}>${dish.price}</Text>

      {dish.options && (
        <View style={{ marginTop: 12 }}>
          <Text style={{ fontWeight: '700' }}>Personalizar</Text>
          {dish.options.map((group) => (
            <View key={group.id} style={{ marginTop: 8 }}>
              <Text style={{ fontWeight: '700', marginBottom: 6 }}>{group.title}</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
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

      <View style={{ marginTop: 12 }}>
        <Text style={{ fontWeight: '700' }}>Cantidad</Text>
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          <TouchableOpacity style={styles.qty} onPress={() => setQuantity(Math.max(1, quantity - 1))}><Text>-</Text></TouchableOpacity>
          <View style={[styles.qty, { justifyContent: 'center', alignItems: 'center' }]}><Text>{quantity}</Text></View>
          <TouchableOpacity style={styles.qty} onPress={() => setQuantity(quantity + 1)}><Text>+</Text></TouchableOpacity>
        </View>
      </View>

      <View style={{ marginTop: 12 }}>
        <Text style={{ fontWeight: '700' }}>Subtotal opciones: ${optionsTotal}</Text>
        <Text style={{ marginTop: 6, fontWeight: '800' }}>Total: ${ (dish.price + optionsTotal) * quantity }</Text>
          <View style={{ marginTop: 10 }}>
          <PrimaryButton title="Agregar al carrito" onPress={() => { addItem({ dish, quantity, options: selectedOptions, optionsTotal }, optionsTotal); navigate('Cart'); }} />
        </View>
      </View>

      <View style={{ marginTop: 8 }}>
        <PrimaryButton title="Volver al menú" onPress={() => navigate('Menu')} style={{ backgroundColor: '#f2f2f2' }} />
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '700' },
  desc: { color: '#666', marginTop: 8 },
  price: { marginTop: 12, fontWeight: '700' },
  qty: { width: 44, height: 44, borderRadius: 8, backgroundColor: '#eee', marginRight: 8, justifyContent: 'center', alignItems: 'center' }
  ,
  option: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, backgroundColor: '#f2f2f2', marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#e6e6e6' },
  optionActive: { backgroundColor: '#21ba45', borderColor: '#1f9b3e' },
  optionLabel: { color: '#222' },
  optionLabelActive: { color: '#fff', fontWeight: '700' }
});
