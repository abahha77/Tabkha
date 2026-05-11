import React from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Star, ShoppingCart, Ban } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { t, language, isArabic } = useLanguage();

  const name = language === 'ar' ? product.nameAr : product.name;
  const description = language === 'ar' ? product.descriptionAr : product.description;

  return (
    <div className={`product-card ${isArabic ? 'rtl' : 'ltr'}`}>
      <div className="product-image">
        <img src={product.image} alt={name} />
      </div>
      <div className="product-info">
        <h3>{name}</h3>
        <p className="description">{description}</p>
        <div className="product-footer">
          <div className="price">${product.price}</div>
          <div className="rating"><Star size={13} fill="currentColor" /> {product.rating}</div>
        </div>
        <button
          className="add-to-cart-btn"
          onClick={() => addToCart(product)}
          disabled={!product.inStock}
        >
          {product.inStock ? <><ShoppingCart size={15} /> {t('addToCart')}</> : <><Ban size={15} /> {t('outOfStock')}</>}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
