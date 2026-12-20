// إعدادات المتجر. لازم تتطابق مع Store:ShippingFee و Store:TaxRate في Backend/appsettings.json
// مسار لوحة الأدمن. مفيش أي رابط ليه في الموقع. غيّره من VITE_ADMIN_PATH لو عايز مسار سري
const rawAdminPath = (import.meta.env.VITE_ADMIN_PATH || '/manage').trim();
export const ADMIN_PATH = rawAdminPath.startsWith('/') ? rawAdminPath : `/${rawAdminPath}`; // لازم يبدأ بـ / عشان يبقى مسار مطلق

export const STORE = {
  currency: import.meta.env.VITE_CURRENCY || 'EGP',
  shippingFee: Number(import.meta.env.VITE_SHIPPING_FEE ?? 50),
  taxRate: Number(import.meta.env.VITE_TAX_RATE ?? 0.14),
  defaultLang: import.meta.env.VITE_DEFAULT_LANG || 'en', // 'ar' لو عايز العربي هو الافتراضي
};
