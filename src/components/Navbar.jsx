import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { ShoppingCart, UtensilsCrossed, Globe, LogOut, LayoutDashboard, ClipboardList } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const { t, language, toggleLanguage, isArabic } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`navbar ${isArabic ? 'rtl' : 'ltr'}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <UtensilsCrossed size={22} strokeWidth={2.5} />
          Tabkha
        </Link>

        <div className="nav-menu">
          <Link to="/" className="nav-link">{t('home')}</Link>
          <Link to="/menu" className="nav-link">{t('menu')}</Link>
        </div>

        <div className="nav-right">
          <Link to="/cart" className="nav-link cart-link">
            <ShoppingCart size={18} />
            {t('cart')}
            <span className="badge">{getTotalItems()}</span>
          </Link>

          {user ? (
            <div className="user-menu">
              <span className="user-name">{user.name}</span>
              {user.role === 'admin' && (
                <Link to="/admin" className="nav-link admin-link">
                  <LayoutDashboard size={15} />
                  {t('admin')}
                </Link>
              )}
              {user.role === 'customer' && (
                <Link to="/orders" className="nav-link orders-link">
                  <ClipboardList size={15} />
                  {t('orders')}
                </Link>
              )}
              <button onClick={handleLogout} className="logout-btn">
                <LogOut size={15} />
                {t('logout')}
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="nav-link">{t('login')}</Link>
              <Link to="/signup" className="nav-link signup-link">{t('signup')}</Link>
            </div>
          )}

          <button onClick={toggleLanguage} className="language-toggle">
            <Globe size={15} />
            {language.toUpperCase()}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
