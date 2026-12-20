import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { STORE } from '../config';

// الشحن والضريبة من السيرفر (الأدمن بيغيّرهم من لوحة التحكم). لو السيرفر مش متاح بنستخدم القيم الافتراضية.
export function useStoreSettings() {
  const [settings, setSettings] = useState({ shippingFee: STORE.shippingFee, taxRate: STORE.taxRate });
  useEffect(() => {
    let off = false;
    api.settings()
      .then((s) => !off && setSettings({ shippingFee: Number(s.shippingFee), taxRate: Number(s.taxRate) }))
      .catch(() => {});
    return () => {
      off = true;
    };
  }, []);
  return settings;
}
