import { useEffect, useRef, useState } from 'react';
import { api, auth } from '../../api/client';

const POLL_MS = 20000;

// بيسأل السيرفر كل 20 ثانية عن الطلبات المعلّقة والرسائل الجديدة،
// وبيطلّع تنبيه لما يوصل طلب أو رسالة جديدة وانت فاتح لوحة الأدمن.
export function useAdminAlerts() {
  const [counts, setCounts] = useState({ pendingOrders: 0, unreadMessages: 0 });
  const [toast, setToast] = useState(null);
  const prev = useRef(null);

  useEffect(() => {
    if (!auth.isLoggedIn() || auth.getUser()?.role !== 'Admin') return undefined; // مش أدمن: متسألش السيرفر
    let off = false;
    const check = async () => {
      try {
        const [stats, messages] = await Promise.all([api.stats(), api.messages()]);
        if (off) return;
        const next = {
          totalOrders: stats.orders,
          pendingOrders: stats.pendingOrders,
          unreadMessages: messages.filter((m) => !m.isRead).length,
        };
        const before = prev.current;
        if (before) {
          if (next.totalOrders > before.totalOrders) setToast({ kind: 'order', count: next.totalOrders - before.totalOrders });
          else if (next.unreadMessages > before.unreadMessages) setToast({ kind: 'message', count: next.unreadMessages - before.unreadMessages });
        }
        prev.current = next;
        setCounts({ pendingOrders: next.pendingOrders, unreadMessages: next.unreadMessages });
      } catch {
        /* هنحاول تاني في الدورة الجاية */
      }
    };
    check();
    const id = setInterval(check, POLL_MS);
    return () => {
      off = true;
      clearInterval(id);
    };
  }, []);

  // رقم التنبيهات في عنوان التبويب عشان تلاحظه وانت في صفحة تانية
  useEffect(() => {
    const total = counts.pendingOrders + counts.unreadMessages;
    const base = document.title.replace(/^\(\d+\)\s*/, '');
    document.title = total > 0 ? `(${total}) ${base}` : base;
    return () => {
      document.title = base;
    };
  }, [counts]);

  return { counts, toast, dismiss: () => setToast(null) };
}
