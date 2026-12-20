import { useEffect, useRef } from 'react';
import { api, auth, AUTH_EVENT } from '../api/client';
import { useCart } from './useCart';
import { useFavorites } from './useFavorites';

const pick = (i) => ({
  id: Number(i.id) || 0,
  name: String(i.name ?? ''),
  price: Number(i.price) || 0,
  image: i.image ? String(i.image) : null,
  category: i.category ? String(i.category) : null,
  quantity: i.quantity ? Number(i.quantity) : null,
});

// بيربط السلة والمفضلة بحساب المستخدم على السيرفر:
// - بعد تسجيل الدخول: بيحمّلهم من الحساب
// - أي تغيير: بيتحفظ على الحساب (عشان تظهر للأدمن وعشان تفضل على أي جهاز)
// - بعد تسجيل الخروج: بيفضّيهم من المتصفح
const UserStateSync = () => {
  const { cart, replaceCart } = useCart();
  const { favorites, replaceFavorites } = useFavorites();
  const hydrated = useRef(false);
  const fns = useRef({ replaceCart, replaceFavorites });

  useEffect(() => {
    fns.current = { replaceCart, replaceFavorites };
  });

  useEffect(() => {
    let cancelled = false;
    const hydrate = async () => {
      hydrated.current = false;
      if (!auth.isLoggedIn()) {
        fns.current.replaceCart([]);
        fns.current.replaceFavorites([]);
        return;
      }
      try {
        const state = await api.getMyState();
        if (cancelled) return;
        fns.current.replaceCart(state.cart);
        fns.current.replaceFavorites(state.favorites);
        hydrated.current = true;
      } catch {
        /* السيرفر مش متاح: مش هنكتب فوق بيانات الحساب */
      }
    };
    hydrate();
    window.addEventListener(AUTH_EVENT, hydrate);
    return () => {
      cancelled = true;
      window.removeEventListener(AUTH_EVENT, hydrate);
    };
  }, []);

  useEffect(() => {
    if (!hydrated.current || !auth.isLoggedIn()) return undefined;
    const timer = setTimeout(() => {
      api.saveMyState({ favorites: favorites.map(pick), cart: cart.map(pick) }).catch(() => {});
    }, 700);
    return () => clearTimeout(timer);
  }, [cart, favorites]);

  return null;
};

export default UserStateSync;
