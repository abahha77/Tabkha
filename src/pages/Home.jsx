import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockData';
import { Truck, UtensilsCrossed, CreditCard, Star, ChevronRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { t, isArabic } = useLanguage();
  const featuredProducts = mockProducts.slice(0, 6);

  return (
    <div className={`home-page ${isArabic ? 'rtl' : 'ltr'}`}>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>{t('welcome')}</h1>
          <p>{t('heroSubtitle')}</p>
          <Link to="/menu" className="cta-button">
            {t('orderNow')}
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>{t('whyChooseUs')}</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><Truck size={36} strokeWidth={1.5} /></div>
            <h3>{t('fastDelivery')}</h3>
            <p>{t('fastDeliveryDesc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><UtensilsCrossed size={36} strokeWidth={1.5} /></div>
            <h3>{t('freshFood')}</h3>
            <p>{t('freshFoodDesc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><CreditCard size={36} strokeWidth={1.5} /></div>
            <h3>{t('easyPayment')}</h3>
            <p>{t('easyPaymentDesc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Star size={36} strokeWidth={1.5} /></div>
            <h3>{t('qualityService')}</h3>
            <p>{t('qualityServiceDesc')}</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <h2>{t('featuredProducts')}</h2>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="view-all">
          <Link to="/menu" className="view-all-btn">
            {t('viewAll')}
            <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>{t('howItWorks')}</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>{t('selectFood')}</h3>
            <p>{t('selectFoodDesc')}</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>{t('addToCart')}</h3>
            <p>{t('addToCartDesc')}</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>{t('checkout')}</h3>
            <p>{t('checkoutDesc')}</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>{t('trackOrder')}</h3>
            <p>{t('trackOrderDesc')}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
