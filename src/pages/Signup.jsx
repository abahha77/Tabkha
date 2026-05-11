import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { validateEmail, validatePassword } from '../utils/helpers';
import './Auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
    city: '',
    zipCode: ''
  });
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const { t, isArabic } = useLanguage();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError(t('fullName'));
      return;
    }

    if (!validateEmail(formData.email)) {
      setError(t('invalidEmail'));
      return;
    }

    if (!validatePassword(formData.password)) {
      setError(t('passwordMinLength'));
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(t('passwordMismatch'));
      return;
    }

    try {
      signup(formData.email, formData.name, formData.password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={`auth-page signup-page ${isArabic ? 'rtl' : 'ltr'}`}>
      <div className="auth-container">
        <h1>{t('signup')}</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>{t('fullName')}</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={t('fullName')}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('email')}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t('email')}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('phone')}</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder={t('phone')}
            />
          </div>

          <div className="form-group">
            <label>{t('address')}</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder={t('address')}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{t('city')}</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder={t('city')}
              />
            </div>

            <div className="form-group">
              <label>{t('zipCode')}</label>
              <input
                type="text"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleChange}
                placeholder={t('zipCode')}
              />
            </div>
          </div>

          <div className="form-group">
            <label>{t('password')}</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={t('password')}
              required
            />
          </div>

          <div className="form-group">
            <label>{t('confirmPassword')}</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder={t('confirmPassword')}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            {t('signup')}
          </button>
        </form>

        <p className="auth-link">
          {t('alreadyHaveAccount')}{' '}
          <Link to="/login">{t('login')}</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
