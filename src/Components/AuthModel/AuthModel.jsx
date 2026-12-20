import React from 'react';
import { useNavigate } from 'react-router-dom';
import { api, auth } from '../../api/client';
import { ADMIN_PATH } from '../../config';
import { useI18n } from '../../i18n/useI18n';

const ForgotPassword = ({ onBack }) => {
    const { t } = useI18n();
    const navigate = useNavigate();
    const [email, setEmail] = React.useState('');
    const [error, setError] = React.useState('');
    const [busy, setBusy] = React.useState(false);
    const submit = async (e) => {
        e.preventDefault();
        setError('');
        setBusy(true);
        try {
            await api.forgotPassword(email);
            // بنودّيه لصفحة إدخال الكود
            navigate(`/reset-password?email=${encodeURIComponent(email.trim())}`);
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    };
    return (
        <form onSubmit={submit} className="space-y-4">
            <p className="text-sm text-[var(--text-light)]">{t('Enter your email and we will send you a 6-digit code.')}</p>
            {error && <p role="alert" className="p-3 text-sm text-red-700 bg-red-100 rounded-lg">{error}</p>}
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="john@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" />
            <button type="submit" disabled={busy} className="w-full py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60">{busy ? '...' : t('Send code')}</button>
            <button type="button" onClick={onBack} className="block w-full text-center text-blue-600 hover:underline">{t('Back to sign in')}</button>
        </form>
    );
};

const AuthPage = ({ setUser }) => {
    const { t } = useI18n();
    const navigate = useNavigate();
    const [needLogin] = React.useState(() => auth.hasLoginNotice());
    const [isLogin, setIsLogin] = React.useState(true);
    const [forgot, setForgot] = React.useState(false);
    const [notice, setNotice] = React.useState('');
    const [needsVerify, setNeedsVerify] = React.useState(false);
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const [error, setError] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setNotice('');
        setNeedsVerify(false);
        setLoading(true);
        try {
            const result = isLogin
                ? await api.login({ email: formData.email, password: formData.password })
                : await api.register({ name: formData.name, email: formData.email, password: formData.password });
            if (result.requiresVerification) {
                setNotice(t('We sent you a verification email. Activate your account, then sign in.'));
                setIsLogin(true);
                return;
            }
            auth.save(result);
            setUser(result.user);
            const back = auth.takeRedirect();
            if (back) navigate(back, { replace: true });
            else if (result.user.role === 'Admin') navigate(ADMIN_PATH, { replace: true });
        } catch (err) {
            setError(err.message || 'حصل خطأ، حاول تاني');
            if (err.status === 403) setNeedsVerify(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen p-4 bg-gray-100">
            <div className="w-full max-w-md p-8 bg-white shadow-2xl rounded-2xl">

                <h2 className="mb-6 text-3xl font-bold text-center">
                    {isLogin ? t('welcomeBack') : t('createAccount')}
                </h2>
                
                {needLogin && !error && (
                    <p role="status" className="p-3 mb-4 text-sm text-blue-800 bg-blue-100 rounded-lg">{t('Please sign in first to continue')}</p>
                )}

                {notice && <p role="status" className="p-3 mb-4 text-sm text-green-800 bg-green-100 rounded-lg">{notice}</p>}
                {error && (
                    <p role="alert" className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</p>
                )}
                {needsVerify && (
                    <button type="button" onClick={async () => { try { await api.resendVerification(formData.email); setNotice(t('Verification email sent again.')); setError(''); setNeedsVerify(false); } catch (e) { setError(e.message); } }} className="mb-4 text-sm text-blue-600 hover:underline">{t('Resend verification email')}</button>
                )}

                {forgot ? <ForgotPassword onBack={() => setForgot(false)} /> : (
                <>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="block mb-2 text-sm font-medium">{t('fullName')}</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                                placeholder="John Doe"
                            />
                        </div>
                    )}

                    <div>
                        <label className="block mb-2 text-sm font-medium">{t('email')}</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="john@example.com"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium">{t('password')}</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength={8}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="••••••••"
                        />
                    </div>

                    {isLogin && (
                        <button type="button" onClick={() => setForgot(true)} className="text-sm text-blue-600 hover:underline">{t('Forgot password?')}</button>
                    )}

                    <button type="submit" disabled={loading} className="w-full py-4 text-lg text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-60">
                        {loading ? '...' : isLogin ? t('signIn') : t('signUp')}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-blue-600 hover:underline"
                    >
                        {isLogin ? t('noAccount') : t('haveAccount')}
                    </button>
                </div>
                </>
                )}
            </div>
        </div>
    );
};

export default AuthPage;
