import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { api, auth } from '../../api/client';
import { ADMIN_PATH } from '../../config';

const KEY = 'shopverse_vid';

// معرّف عشوائي للمتصفح (من غير أي بيانات شخصية) عشان نعدّ الزوار المختلفين
const getVisitorId = () => {
  try {
    let id = localStorage.getItem(KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(KEY, id);
    }
    return id;
  } catch {
    return null;
  }
};

// بيسجّل كل مشاهدة صفحة. بيتجاهل: التشغيل على جهازك (localhost)، الأدمن، ولوحة الأدمن، ومتصفح مفعّل فيه Do Not Track.
const VisitTracker = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    // زياراتك أثناء التطوير على جهازك مش بتتحسب، العدّ بيبدأ بعد ما الموقع يتحط على الهوست
    if (['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) return;
    if (navigator.doNotTrack === '1') return;
    if (pathname.toLowerCase().startsWith(ADMIN_PATH.toLowerCase())) return;
    if (auth.isLoggedIn() && auth.getUser()?.role === 'Admin') return;
    const id = getVisitorId();
    if (id) api.trackVisit(id).catch(() => {});
  }, [pathname]);
  return null;
};

export default VisitTracker;
