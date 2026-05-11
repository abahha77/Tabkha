import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { mockProducts } from '../data/mockData';
import { Search } from 'lucide-react';
import './Menu.css';


const Menu = () => {
  const { t, language, isArabic } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Sandwiches',
    'Grilled',
    'Salads',
    'Appetizers',
    'Soups',
    'Desserts'
  ];

  const categoriesAr = [
    'الكل',
    'ساندويتشات',
    'مشويات',
    'سلطات',
    'مقبلات',
    'شوربات',
    'حلويات'
  ];

  const displayCategories = isArabic ? categoriesAr : categories;

  const filteredProducts = mockProducts.filter(product => {
    const categoryMatch =
      selectedCategory === (isArabic ? 'الكل' : 'All') ||
      product.categoryAr === selectedCategory ||
      product.category === selectedCategory;

    const productName = language === 'ar' ? product.nameAr : product.name;
    const searchMatch = productName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <div className={`menu-page ${isArabic ? 'rtl' : 'ltr'}`}>
      <h1>{t('menu')}</h1>
      <p className="menu-subtitle">{isArabic ? 'اختر من أشهى المأكولات' : 'Discover our most delicious dishes'}</p>

      <div className="menu-controls">
        <div className="search-box">
          <div className="search-input-wrapper">
            <span className="search-icon"><Search size={16} /></span>
            <input
              type="text"
              placeholder={t('search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="filter-section">
          <h3>{t('categories')}</h3>
          <div className="category-buttons">
            {displayCategories.map((category) => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-results">{t('noResults')}</p>
        )}
      </div>
    </div>
  );
};

export default Menu;
