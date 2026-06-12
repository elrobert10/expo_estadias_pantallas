import React, { createContext, useContext, useState, useMemo } from 'react';

const OrderContext = createContext(null);

function buildSignature(item) {
  return `${item.dish.id}::${JSON.stringify(item.options||{})}`;
}

export function OrderProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);

  const addItem = ({ dish, quantity = 1, options = {}, optionsTotal = 0 }) => {
    const basePrice = dish.price || 0;
    const extrasPrice = optionsTotal || 0;
    const unitPrice = basePrice + extrasPrice;
    const totalPrice = unitPrice * quantity;
    const newItem = { dish, quantity, options, basePrice, extrasPrice, unitPrice, totalPrice };
    newItem.signature = buildSignature(newItem) + `::${Date.now()}`;
    setCart((c) => [...c, newItem]);
  };

  const removeItem = (signature) => setCart((c) => c.filter((i) => i.signature !== signature));
  const clearCart = () => setCart([]);

  const updateQuantity = (signature, quantity) => {
    setCart((c) => c.map((it) => {
      if (it.signature !== signature) return it;
      const nextQuantity = Math.max(1, quantity);
      return {
        ...it,
        quantity: nextQuantity,
        totalPrice: (it.unitPrice ?? it.dish.price ?? 0) * nextQuantity,
      };
    }));
  };

  const subtotal = useMemo(
    () => cart.reduce((s, i) => s + ((i.unitPrice ?? i.dish.price ?? 0) * (i.quantity || 1)), 0),
    [cart]
  );
  const total = subtotal;
  const cartCount = cart.reduce((s, i) => s + (i.quantity || 0), 0);

  return (
    <OrderContext.Provider value={{
      cart,
      addItem,
      removeItem,
      clearCart,
      updateQuantity,
      subtotal,
      total,
      cartCount,
      selectedCategory,
      setSelectedCategory,
      selectedSubcategory,
      setSelectedSubcategory,
    }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrder = () => {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used within OrderProvider');
  return ctx;
};
