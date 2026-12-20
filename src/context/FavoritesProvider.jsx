import React, { useEffect, useMemo, useState } from 'react';
import { FavoritesContext } from './favoritesContextObject';
import { auth } from '../api/client';

const STORAGE_KEY = 'shopverse_favorites';

// نفس منطق السلة: id + name عشان القوائم القديمة فيها ids مكررة بين الأقسام
const same = (a, b) => a.id === b.id && a.name === b.name;

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
};

export const FavoritesProvider = ({ children }) => {
  // تبدأ فاضية، وبتتملي بس لما المستخدم يدوس على القلب
  const [favorites, setFavorites] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      /* التخزين مش متاح */
    }
  }, [favorites]);

  const value = useMemo(
    () => ({
      favorites,
      isFavorite: (product) => favorites.some((f) => same(f, product)),
      toggleFavorite: (product) => {
        if (!auth.requireLogin()) return; // لازم تسجيل دخول الأول
        setFavorites((prev) =>
          prev.some((f) => same(f, product))
            ? prev.filter((f) => !same(f, product))
            : [
                ...prev,
                {
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  category: product.category || product.subcategory || '',
                },
              ]
        );
      },
      replaceFavorites: (list) => setFavorites(Array.isArray(list) ? list : []),
      removeFavorite: (product) => setFavorites((prev) => prev.filter((f) => !same(f, product))),
      clearFavorites: () => setFavorites([]),
    }),
    [favorites]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};
