import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { auth } from '../../api/client';

// أي صفحة جوه الحارس ده مش بتفتح غير لو المستخدم مسجّل دخول.
// لو مش مسجّل: بنفتكر الصفحة ونوديه لصفحة الدخول، وبعد الدخول بيرجع لها.
// (الحماية الحقيقية في السيرفر، ده تجربة استخدام بس)
const RequireAuth = ({ children }) => {
  const location = useLocation();
  if (auth.isLoggedIn()) return children;
  auth.rememberRedirect(location.pathname + location.search);
  return <Navigate to="/Dashboard" replace />;
};

export default RequireAuth;
