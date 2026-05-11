import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { calculateDeliveryFee, calculateTax } from '../utils/helpers';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
  const { t, isArabic } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();

  const subtotal = getTotalPrice();
  const tax = calculateTax(subtotal);
  const deliveryFee = calculateDeliveryFee(subtotal);
  const total = subtotal + tax + deliveryFee;

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className={`cart-page empty-cart ${isArabic ? 'rtl' : 'ltr'}`}>
        <h1>{t('cart')}</h1>
        <div className="empty-message">
          <p>{t('emptyCart')}</p>
          <Link to="/menu" className="continue-btn">
            {t('continueShop')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`cart-page ${isArabic ? 'rtl' : 'ltr'}`}>
      <h1>{t('cart')}</h1>

      <div className="cart-container">
        <div className="cart-items">
          <table className="cart-table">
            <thead>
              <tr>
                <th>{t('name')}</th>
                <th>{t('price')}</th>
                <th>{t('quantity')}</th>
                <th>{t('total')}</th>
                <th>{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item.id, parseInt(e.target.value))
                      }
                      className="quantity-input"
                    />
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="remove-btn"
                    >
                      {t('remove')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-summary">
          <h2>{t('orderSummary')}</h2>
          <div className="summary-item">
            <span>{t('subtotal')}</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-item">
            <span>{t('deliveryFee')}</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="summary-item">
            <span>{t('tax')}</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-item total">
            <span>{t('finalTotal')}</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="cart-actions">
            <button onClick={clearCart} className="clear-btn">
              {t('clearCart')}
            </button>
            <button onClick={handleCheckout} className="checkout-btn">
              {t('checkout')}
            </button>
          </div>

          <Link to="/menu" className="continue-shopping">
            {t('continueShop')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
