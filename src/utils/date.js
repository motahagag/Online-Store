// السيرفر بيرجّع وقت UTC من غير حرف Z، فبنضيفه عشان المتصفح يعرض بتوقيت المستخدم صح
export const parseServerDate = (s) => new Date(/(Z|[+-]\d\d:\d\d)$/.test(s) ? s : `${s}Z`);

export const formatDateTime = (s, lang) =>
  parseServerDate(s).toLocaleString(lang === 'ar' ? 'ar-EG' : undefined, { dateStyle: 'medium', timeStyle: 'short' });
