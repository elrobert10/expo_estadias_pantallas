import React, { useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useOrder } from '../context/OrderContext';
import menu from '../mocks/menu.json';
import DishCard from '../components/DishCard';
import PromoCard from '../components/PromoCard';
import CartFab from '../components/CartFab';
import Header from '../components/Header';

function CategoryStrip({ categories, onSelect, activeId }) {
  return (
    <FlatList
      data={categories}
      horizontal
      keyExtractor={(i) => i.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ alignItems: 'center', paddingVertical: 6 }}
      style={{ maxHeight: 56 }}
      renderItem={({ item }) => (
        <TouchableOpacity style={[styles.catButton, activeId === item.id && styles.catActive]} onPress={() => onSelect(item.id)}>
          <Text style={[styles.catText, activeId === item.id && { color: '#fff' }]}>{item.label}</Text>
        </TouchableOpacity>
      )}
    />
  );
}



export default function MenuScreen({ navigate }) {
  const { selectedCategory, setSelectedCategory, selectedSubcategory, setSelectedSubcategory } = useOrder();

  const categories = menu.categories || [];
  const subcategories = menu.subcategories || [];
  const dishes = menu.dishes || [];
  const promotions = menu.promotions || [];

  const activeCategory = selectedCategory || (categories[0] && categories[0].id);

  const visibleSubcategories = useMemo(() => subcategories.filter(s => s.categoryId === activeCategory), [subcategories, activeCategory]);
  const visibleDishes = useMemo(() => dishes.filter(d => d.categoryId === activeCategory && (!selectedSubcategory || d.subcategoryId === selectedSubcategory)), [dishes, activeCategory, selectedSubcategory]);
  const visiblePromos = useMemo(() => promotions.filter(p => p.categoryId === activeCategory), [promotions, activeCategory]);

  const onOpenDish = (dish) => navigate('Customize', { dish });

  return (
    <View style={styles.container}>
      <Header title={menu.brand.restaurant} subtitle={menu.brand.tagline} />
      <View style={{ paddingHorizontal: 12, paddingTop: 12 }}>
        <CategoryStrip categories={categories} onSelect={(id) => { setSelectedCategory(id); setSelectedSubcategory(null); }} activeId={activeCategory} />

        <View style={{ marginTop: 12 }}>
          <FlatList
            data={visiblePromos}
            horizontal
            keyExtractor={(i) => i.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => <PromoCard promo={item} />}
          />
        </View>
      </View>

      {visibleSubcategories.length > 0 && (
        <FlatList
          data={visibleSubcategories}
          horizontal
          keyExtractor={(i) => i.id}
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 12, maxHeight: 56 }}
          contentContainerStyle={{ alignItems: 'center', paddingVertical: 6 }}
          ListHeaderComponent={() => (
            <TouchableOpacity style={[styles.subButton, !selectedSubcategory && styles.subActive]} onPress={() => setSelectedSubcategory(null)}>
              <Text style={!selectedSubcategory ? { color: '#fff' } : {}}>Todo</Text>
            </TouchableOpacity>
          )}
          ListHeaderComponentStyle={{ marginRight: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={[styles.subButton, selectedSubcategory === item.id && styles.subActive]} onPress={() => setSelectedSubcategory(item.id)}>
              <Text style={selectedSubcategory === item.id ? { color: '#fff' } : {}}>{item.label}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      <View style={{ flex: 1, paddingHorizontal: 12 }}>
        <Text style={styles.section}>Platos</Text>
        <FlatList
          data={visibleDishes}
          keyExtractor={(i) => i.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={{ paddingBottom: 140, paddingTop: 8 }}
          renderItem={({ item }) => (
            <View style={styles.gridItem}>
              <DishCard dish={item} onPress={onOpenDish} />
            </View>
          )}
        />
      </View>
      <CartFab onPress={() => navigate('Cart')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  header: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  
  catButton: { paddingVertical: 6, paddingHorizontal: 12, backgroundColor: '#eee', borderRadius: 8, marginRight: 8, alignItems: 'center' },
  catText: { fontWeight: '600' },
  catActive: { backgroundColor: '#21ba45' },
  subButton: { paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#f2f2f2', marginRight: 8, borderRadius: 6, alignItems: 'center' },
  subActive: { backgroundColor: '#21ba45' },
  section: { marginTop: 12, fontSize: 18, fontWeight: '700' },
  gridItem: { flexBasis: '48%' },
  card: { padding: 12, backgroundColor: '#fafafa', borderRadius: 8, marginTop: 8 },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  cardSubtitle: { color: '#666', marginTop: 4 },
  cardPrice: { marginTop: 6, fontWeight: '700' },
  cartButton: { position: 'absolute', right: 16, bottom: 24, backgroundColor: '#21ba45', padding: 12, borderRadius: 24 },
  promoCard: { padding: 12, backgroundColor: '#fff3cd', borderRadius: 8, marginRight: 10 }
});
