// طبقة التواصل مع الباك اند (ASP.NET Core).
// في التطوير: Vite بيعمل proxy لأي طلب على /api للباك اند (شوف vite.config.js).
// في الإنتاج: لو الفرونت والباك على نفس الدومين سيب VITE_API_URL فاضي.
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const TOKEN_KEY = 'shopverse_token';
const USER_KEY = 'shopverse_user';

export const AUTH_EVENT = 'shopverse-auth';
const REDIRECT_KEY = 'shopverse_redirect';
const NOTICE_KEY = 'shopverse_login_notice';

// بنقرا وقت انتهاء التوكن (exp) من غير ما نتحقق من التوقيع، التحقق الحقيقي في السيرفر
const tokenExpiry = (token) => {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(payload)).exp ?? null;
  } catch {
    return null;
  }
};

export const auth = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  isLoggedIn: () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return false;
    const exp = tokenExpiry(token);
    if (exp && exp * 1000 < Date.now()) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      return false;
    }
    return true;
  },
  // لو المستخدم مش مسجّل دخول: نفتكر الصفحة الحالية ونوديه لصفحة الدخول. بترجّع true لو مسموح يكمّل.
  requireLogin: () => {
    if (auth.isLoggedIn()) return true;
    auth.rememberRedirect(window.location.pathname + window.location.search);
    window.location.assign('/Dashboard');
    return false;
  },
  // نفتكر الصفحة اللي المستخدم كان عايزها + نعلّم إنه اتحوّل لأنه لازم يسجّل دخول
  rememberRedirect: (path) => {
    try {
      if (!path.toLowerCase().startsWith('/dashboard')) sessionStorage.setItem(REDIRECT_KEY, path);
      sessionStorage.setItem(NOTICE_KEY, '1');
    } catch {
      /* ignore */
    }
  },
  hasLoginNotice: () => {
    try {
      return sessionStorage.getItem(NOTICE_KEY) === '1';
    } catch {
      return false;
    }
  },
  // بعد نجاح الدخول: نرجّع المستخدم للصفحة اللي كان فيها ونمسح العلامات
  takeRedirect: () => {
    try {
      const path = sessionStorage.getItem(REDIRECT_KEY);
      sessionStorage.removeItem(REDIRECT_KEY);
      sessionStorage.removeItem(NOTICE_KEY);
      return path || null;
    } catch {
      return null;
    }
  },
  getUser: () => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
      return null;
    }
  },
  save: ({ token, user }) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    window.dispatchEvent(new Event(AUTH_EVENT));
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    window.dispatchEvent(new Event(AUTH_EVENT));
  },
};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, { method = 'GET', body } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const token = auth.getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError('تعذّر الاتصال بالسيرفر', 0);
  }

  if (res.status === 204) return null;
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    /* الرد مش JSON (مثلاً صفحة الـ Vite لما الباك مش شغال) */
  }
  if (!res.ok) {
    if (res.status === 401 && token) auth.clear();
    throw new ApiError(data?.message || data?.title || `خطأ ${res.status}`, res.status);
  }
  if (data === null && text) throw new ApiError('رد غير متوقع من السيرفر', res.status);
  return data;
}

export const api = {
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  me: () => request('/auth/me'),

  getProducts: (params = {}) => {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')
    ).toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  createProduct: (p) => request('/products', { method: 'POST', body: p }),
  updateProduct: (id, p) => request(`/products/${id}`, { method: 'PUT', body: p }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),

  createOrder: (payload) => request('/orders', { method: 'POST', body: payload }),
  myOrders: () => request('/orders/mine'),
  allOrders: () => request('/orders'),
  updateOrderStatus: (id, status) => request(`/orders/${id}/status`, { method: 'PUT', body: { status } }),

  users: () => request('/users'),
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),
  stats: () => request('/stats'),

  // إعدادات المتجر (الشحن والضريبة)
  settings: () => request('/settings'),
  updateSettings: (payload) => request('/settings', { method: 'PUT', body: payload }),

  // تعليقات المنتجات
  productReviews: (productId) => request(`/products/${productId}/reviews`),
  addReview: (productId, payload) => request(`/products/${productId}/reviews`, { method: 'POST', body: payload }),
  allReviews: () => request('/reviews'),
  deleteReview: (id) => request(`/reviews/${id}`, { method: 'DELETE' }),

  forgotPassword: (email) => request('/auth/forgot-password', { method: 'POST', body: { email } }),
  resetPassword: (email, code, password) => request('/auth/reset-password', { method: 'POST', body: { email, code, password } }),
  verifyEmail: (token) => request('/auth/verify-email', { method: 'POST', body: { token } }),
  resendVerification: (email) => request('/auth/resend-verification', { method: 'POST', body: { email } }),
  cancelMyOrder: (id) => request(`/orders/${id}/cancel`, { method: 'PUT' }),

  // النشرة البريدية + تقييمات المتجر العامة
  subscribe: (email) => request('/subscribers', { method: 'POST', body: { email } }),
  subscribers: () => request('/subscribers'),
  deleteSubscriber: (id) => request(`/subscribers/${id}`, { method: 'DELETE' }),
  testimonials: () => request('/testimonials'),
  addTestimonial: (payload) => request('/testimonials', { method: 'POST', body: payload }),

  // رسائل اتصل بنا
  sendContact: (payload) => request('/contact', { method: 'POST', body: payload }),
  messages: () => request('/contact'),
  markMessage: (id, read) => request(`/contact/${id}/read?read=${read ? 'true' : 'false'}`, { method: 'PUT' }),
  deleteMessage: (id) => request(`/contact/${id}`, { method: 'DELETE' }),

  // سجل النشاط والتقارير (أدمن)
  activity: (take = 200) => request(`/activity?take=${take}`),
  trackVisit: (visitorId) => request('/visits', { method: 'POST', body: { visitorId } }),
  visitsReport: (days = 30) => request(`/reports/visits?days=${days}`),
  salesReport: (days = 30) => request(`/reports/sales?days=${days}`),
  inventoryReport: (threshold = 5) => request(`/reports/inventory?threshold=${threshold}`),
  customersReport: () => request('/reports/customers'),
  shopperActivity: () => request('/reports/shopper-activity'),

  // المفضلة والسلة على حساب المستخدم
  getMyState: () => request('/me/state'),
  saveMyState: (payload) => request('/me/state', { method: 'PUT', body: payload }),
};

// رفع صورة منتج (أدمن). بيرجّع { url }
export async function uploadImage(file) {
  const body = new FormData();
  body.append('file', file);
  let res;
  try {
    res = await fetch(`${API_URL}/api/products/upload`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${auth.getToken()}` },
      body,
    });
  } catch {
    throw new ApiError('تعذّر الاتصال بالسيرفر', 0);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(data?.message || `خطأ ${res.status}`, res.status);
  return data;
}

// تنزيل ملف (CSV) من السيرفر مع التوكن
export async function downloadExport(kind) {
  const res = await fetch(`${API_URL}/api/reports/export/${encodeURIComponent(kind)}`, {
    headers: { Authorization: `Bearer ${auth.getToken()}` },
  });
  if (!res.ok) throw new ApiError(`خطأ ${res.status}`, res.status);
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${kind}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
