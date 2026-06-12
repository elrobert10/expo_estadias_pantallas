import React, { useMemo } from 'react';
import { View, Text, FlatList, ScrollView, TouchableOpacity, StyleSheet, Platform, useWindowDimensions } from 'react-native';
import { useOrder } from '../context/OrderContext';
import menu from '../mocks/menu.json';
import DishCard from '../components/DishCard';
import PromoCard from '../components/PromoCard';
import CartFab from '../components/CartFab';
import Header from '../components/Header';
import { colors, radius, shadows, spacing } from '../theme/design';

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
  const { width } = useWindowDimensions();
  const isWeb = Platform.OS === 'web';
  const contentPadding = isWeb ? (width < 640 ? 8 : 12) : 12;
  const { selectedCategory, setSelectedCategory, selectedSubcategory, setSelectedSubcategory } = useOrder();

  const categories = menu.categories || [];
  const subcategories = menu.subcategories || [];
  const dishes = menu.dishes || [];
  const promotions = menu.promotions || [];

  const activeCategory = selectedCategory || (categories[0] && categories[0].id);

  const visibleSubcategories = useMemo(() => subcategories.filter(s => s.categoryId === activeCategory), [subcategories, activeCategory]);
  const visibleDishes = useMemo(() => dishes.filter(d => d.categoryId === activeCategory && (!selectedSubcategory || d.subcategoryId === selectedSubcategory)), [dishes, activeCategory, selectedSubcategory]);
  const visiblePromos = useMemo(() => promotions.filter(p => p.categoryId === activeCategory), [promotions, activeCategory]);
  const dishColumns = isWeb
    ? (width >= 1680 ? 6 : width >= 1440 ? 5 : width >= 1180 ? 4 : width >= 900 ? 3 : width >= 620 ? 2 : 1)
    : 2;
  const gridItemMargin = isWeb ? (width < 700 ? 6 : 8) : 8;
  const webGridWidth = Math.max(width - contentPadding * 2 - 24, 0);
  const webCardWidth = Math.max(150, Math.floor((webGridWidth - dishColumns * gridItemMargin * 2) / dishColumns));
  const mobileCardWidth = Math.max(0, Math.floor((width - contentPadding * 2 - 24) / 2));

  const onOpenDish = (dish) => navigate('Customize', { dish });
  const selectedCategoryLabel = categories.find((item) => item.id === activeCategory)?.label || 'MENÚ';

  return (
    <View style={styles.container}>
      <Header title={menu.brand.restaurant} subtitle={menu.brand.tagline} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingHorizontal: contentPadding }]}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <View style={styles.heroBadgeRow}>
            <View style={styles.heroBadge}><Text style={styles.heroBadgeText}>{selectedCategoryLabel}</Text></View>
            <Text style={styles.heroHint}>{visibleDishes.length} platillos visibles</Text>
          </View>
          <Text style={styles.heroTitle}>Selecciona, personaliza y manda el pedido sin fricción.</Text>
          <Text style={styles.heroSubtitle}>La interfaz está pensada para que el cliente entienda qué hay, cuánto cuesta y qué sigue.</Text>
        </View>

        <View style={{ marginTop: 12 }}>
          <CategoryStrip categories={categories} onSelect={(id) => { setSelectedCategory(id); setSelectedSubcategory(null); }} activeId={activeCategory} />
        </View>

        <View style={{ marginTop: 12 }}>
          <FlatList
            data={visiblePromos}
            horizontal
            keyExtractor={(i) => i.id}
            showsHorizontalScrollIndicator={false}
            ListEmptyComponent={() => (
              <View style={styles.emptyPromo}>
                <Text style={styles.emptyPromoTitle}>Sin promos activas</Text>
                <Text style={styles.emptyPromoText}>Cuando cargues promociones del mock, aparecerán aquí como banner.</Text>
              </View>
            )}
            renderItem={({ item }) => <PromoCard promo={item} />}
          />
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
                <Text style={!selectedSubcategory ? styles.subTextActive : styles.subText}>Todo</Text>
              </TouchableOpacity>
            )}
            ListHeaderComponentStyle={{ marginRight: 8 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={[styles.subButton, selectedSubcategory === item.id && styles.subActive]} onPress={() => setSelectedSubcategory(item.id)}>
                <Text style={selectedSubcategory === item.id ? styles.subTextActive : styles.subText}>{item.label}</Text>
              </TouchableOpacity>
            )}
          />
        )}

        <View style={styles.sectionRow}>
          <Text style={styles.section}>Platillos</Text>
          <Text style={styles.sectionCount}>{visibleDishes.length} resultados</Text>
        </View>

        {visibleDishes.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No hay platillos en esta sección</Text>
            <Text style={styles.emptyText}>Prueba otra categoría o agrega más datos al mock para mostrar más variedad.</Text>
          </View>
        ) : (
          <View style={styles.dishWrap}>
            {visibleDishes.map((item) => (
              <View
                key={item.id}
                style={[
                  styles.gridItem,
                  isWeb && styles.gridItemWeb,
                  isWeb
                    ? { flexBasis: webCardWidth, maxWidth: webCardWidth }
                    : { flexBasis: mobileCardWidth, maxWidth: mobileCardWidth },
                ]}
              >
                <DishCard dish={item} onPress={onOpenDish} />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
      <CartFab onPress={() => navigate('Cart')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  heroBadgeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, backgroundColor: colors.accentSoft },
  heroBadgeText: { color: colors.accent, fontWeight: '900', fontSize: 12 },
  heroHint: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  heroTitle: { marginTop: 12, fontSize: 22, lineHeight: 29, fontWeight: '900', color: colors.text },
  heroSubtitle: { marginTop: 8, color: colors.muted, lineHeight: 20 },
  catButton: { paddingVertical: 8, paddingHorizontal: 14, backgroundColor: colors.surfaceStrong, borderRadius: 999, marginRight: 8, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  catText: { fontWeight: '800', color: colors.text },
  catActive: { backgroundColor: colors.brand, borderColor: colors.brand },
  scrollView: { flex: 1, alignSelf: 'stretch', width: '100%' },
  scrollContent: { paddingTop: 12, paddingBottom: 140, alignSelf: 'stretch', width: '100%', flexGrow: 1 },
  subButton: { paddingVertical: 8, paddingHorizontal: 12, backgroundColor: colors.surfaceStrong, marginRight: 8, borderRadius: 999, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  subActive: { backgroundColor: colors.text, borderColor: colors.text },
  subText: { color: colors.text, fontWeight: '700' },
  subTextActive: { color: '#fff', fontWeight: '800' },
  sectionRow: { marginTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  section: { fontSize: 18, fontWeight: '900', color: colors.text },
  sectionCount: { color: colors.muted, fontWeight: '700', fontSize: 12 },
  dishWrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, width: '100%' },
  gridItem: { flex: 1, paddingHorizontal: 8, minWidth: 0 },
  gridItemWeb: { flexGrow: 0, flexShrink: 0, flexBasis: 'auto' },
  emptyState: {
    marginTop: 18,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyTitle: { fontWeight: '900', color: colors.text, fontSize: 16 },
  emptyText: { marginTop: 6, color: colors.muted, lineHeight: 20 },
  emptyPromo: {
    width: 260,
    padding: 16,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    marginRight: 12,
  },
  emptyPromoTitle: { fontWeight: '900', color: colors.text },
  emptyPromoText: { marginTop: 6, color: colors.muted, lineHeight: 18 },
});
