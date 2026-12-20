import { useEffect, useState } from 'react';
import { api } from '../api/client';

// بيرجّع المنتجات من الباك اند. لو الباك اند مش شغال بيرجّع null
// والمكوّن بيكمّل بالقائمة الثابتة اللي جواه (fallback)، فالموقع ما يبوظش.
export function useProducts({ category, featured } = {}) {
  const [products, setProducts] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .getProducts({ category, featured: featured ? 'true' : undefined })
      .then((list) => {
        if (cancelled || !Array.isArray(list) || list.length === 0) return;
        setProducts(list.map((p) => ({ ...p, subcategory: p.subCategory })));
      })
      .catch(() => {
        /* نكمّل بالبيانات الثابتة */
      });
    return () => {
      cancelled = true;
    };
  }, [category, featured]);

  return { products };
}
