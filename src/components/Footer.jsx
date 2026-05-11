import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { UtensilsCrossed, Users, MessageCircle, Camera, FileText, Shield } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const { t, isArabic } = useLanguage();

  return (
    <footer className={`footer ${isArabic ? 'rtl' : 'ltr'}`}>
      <div className="footer-container">
        <div className="footer-section">
          <h3>
            <UtensilsCrossed size={16} strokeWidth={2} />
            Tabkha
          </h3>
          <p>{t('about')}</p>
        </div>

        <div className="footer-section">
          <h4>{t('contact')}</h4>
          <p>Email: info@tabkha.com</p>
          <p>Phone: +1 234 567 8900</p>
        </div>

        <div className="footer-section">
          <h4>{t('followUs')}</h4>
          <div className="social-links">
            <a href="#facebook" className="social-link">
              <Users size={18} />
              Facebook
            </a>
            <a href="#twitter" className="social-link">
              <MessageCircle size={18} />
              Twitter
            </a>
            <a href="#instagram" className="social-link">
              <Camera size={18} />
              Instagram
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>{t('terms')}</h4>
          <a href="#terms" className="footer-link">
            <FileText size={14} />
            {t('terms')}
          </a>
          <a href="#privacy" className="footer-link">
            <Shield size={14} />
            {t('privacy')}
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Tabkha. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
