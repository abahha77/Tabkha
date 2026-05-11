import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { validateEmail, validatePassword } from '../utils/helpers';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const { login, loginAdmin } = useAuth();
  const { t, isArabic } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!validateEmail(email)) {
      setError(t('invalidEmail'));
      return;
    }

    if (!validatePassword(password)) {
      setError(t('password'));
      return;
    }

    try {
      if (isAdmin) {
        loginAdmin(email, password);
      } else {
        login(email, password);
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={`auth-page login-page ${isArabic ? 'rtl' : 'ltr'}`}>
      <div className="auth-container">
        <h1>{t('login')}</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>{t('email')}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('email')}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('password')}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t('password')}
              required
            />
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="admin-login"
              checked={isAdmin}
              onChange={(e) => setIsAdmin(e.target.checked)}
            />
            <label htmlFor="admin-login">{t('adminLogin')}</label>
          </div>

          {isAdmin && (
            <p className="admin-hint">
              Demo: admin@tabkha.com / admin123
            </p>
          )}

          <button type="submit" className="submit-btn">
            {t('login')}
          </button>
        </form>

        <p className="auth-link">
          {t('dontHaveAccount')}{' '}
          <Link to="/signup">{t('signup')}</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
