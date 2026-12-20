import React, { useEffect, useMemo, useState } from 'react';
import { CartContext } from './cartContextObject';
import { auth } from '../api/client';

const sameItem = (a, b) => a.id === b.id && a.name === b.name;

const STORAGE_KEY = 'shopverse_cart';

const loadCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(loadCart);

  // نحفظ السلة عشان ما تضيعش لما المستخدم يتنقل بين الصفحات أو يعمل refresh
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* التخزين مش متاح، نكمل من غير حفظ */
    }
  }, [cart]);

  const value = useMemo(() => {
    const addToCart = (product) => {
      if (!auth.requireLogin()) return; // لازم تسجيل دخول الأول
      setCart((prev) => {
        const existing = prev.find((item) => sameItem(item, product));
        if (existing) {
          return prev.map((item) =>
            sameItem(item, product) ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { ...product, quantity: 1 }];
      });
    };

    const removeFromCart = (target) => setCart((prev) => prev.filter((item) => !sameItem(item, target)));

    const updateQuantity = (target, quantity) =>
      setCart((prev) =>
        quantity <= 0
          ? prev.filter((item) => !sameItem(item, target))
          : prev.map((item) => (sameItem(item, target) ? { ...item, quantity } : item))
      );

    const clearCart = () => setCart([]);

    return {
      cart,
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      replaceCart: (list) => setCart(Array.isArray(list) ? list : []),
    };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
