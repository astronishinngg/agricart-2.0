import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (listing) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.listingId === listing.id);
      if (exists) {
        return prev.map((i) =>
          i.listingId === listing.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          listingId: listing.id,
          emoji:     listing.emoji,
          cropName:  listing.cropName,
          price:     listing.price,
          qty:       1,
        },
      ];
    });
  };

  const removeItem = (listingId) =>
    setItems((prev) => prev.filter((i) => i.listingId !== listingId));

  const updateQty = (listingId, qty) => {
    if (qty <= 0) return removeItem(listingId);
    setItems((prev) =>
      prev.map((i) => (i.listingId === listingId ? { ...i, qty } : i))
    );
  };

  const clearCart = () => setItems([]);

  const total     = items.reduce((s, i) => s + i.price * i.qty, 0);
  const itemCount = items.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQty, clearCart, total, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
