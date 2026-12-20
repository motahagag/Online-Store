import { useCallback, useEffect, useState } from 'react';

// تحميل بيانات من الـ API مع حالة التحميل والخطأ وإعادة التحميل
export function useLoad(loader, key = 0) {
  const [state, setState] = useState({ data: null, error: '', loading: true });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let off = false;
    loader()
      .then((data) => !off && setState({ data, error: '', loading: false }))
      .catch((err) => !off && setState({ data: null, error: err.message, loading: false }));
    return () => {
      off = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick, key]);
  const reload = useCallback(() => setTick((n) => n + 1), []);
  const setData = useCallback((updater) => setState((s) => ({ ...s, data: typeof updater === 'function' ? updater(s.data) : updater })), []);
  return { ...state, reload, setData };
}
