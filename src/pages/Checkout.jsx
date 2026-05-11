import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { calculateDeliveryFee, calculateTax, generateOrderId } from '../utils/helpers';
import './Checkout.css';

const Checkout = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const { t, isArabic } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('online');
  const [deliveryInfo, setDeliveryInfo] = useState({
    address: '',
    city: '',
    zipCode: '',
    phone: ''
  });

  const [cardInfo, setCardInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const subtotal = getTotalPrice();
  const tax = calculateTax(subtotal);
  const deliveryFee = calculateDeliveryFee(subtotal);
  const total = subtotal + tax + deliveryFee;

  const handleDeliveryChange = (e) => {
    const { name, value } = e.target;
    setDeliveryInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!deliveryInfo.address || !deliveryInfo.city || !deliveryInfo.zipCode) {
      alert(t('fillAllFields'));
      return;
    }

    if (paymentMethod === 'online') {
      if (!cardInfo.cardNumber || !cardInfo.expiryDate || !cardInfo.cvv) {
        alert(t('fillAllFields'));
        return;
      }
    }

    // Create order
    const orderId = generateOrderId();
    const order = {
      id: orderId,
      date: new Date(),
      status: 'pending',
      items: cart,
      total: total,
      paymentMethod: paymentMethod,
      deliveryInfo: deliveryInfo,
      userId: user.id
    };

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    clearCart();
    navigate(`/order-confirmation/${orderId}`);
  };

  if (cart.length === 0) {
    return (
      <div className={`checkout-page ${isArabic ? 'rtl' : 'ltr'}`}>
        <h1>{t('checkout')}</h1>
        <p>{t('emptyCart')}</p>
      </div>
    );
  }

  return (
    <div className={`checkout-page ${isArabic ? 'rtl' : 'ltr'}`}>
      <h1>{t('checkout')}</h1>

      <div className="checkout-container">
        <div className="checkout-form">
          <form onSubmit={handlePlaceOrder}>
            {/* Delivery Information */}
            <section className="form-section">
              <h2>{t('deliveryAddress')}</h2>
              <div className="form-group">
                <label>{t('address')}</label>
                <input
                  type="text"
                  name="address"
                  value={deliveryInfo.address}
                  onChange={handleDeliveryChange}
                  placeholder={t('address')}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{t('city')}</label>
                  <input
                    type="text"
                    name="city"
                    value={deliveryInfo.city}
                    onChange={handleDeliveryChange}
                    placeholder={t('city')}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>{t('zipCode')}</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={deliveryInfo.zipCode}
                    onChange={handleDeliveryChange}
                    placeholder={t('zipCode')}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>{t('phone')}</label>
                <input
                  type="tel"
                  name="phone"
                  value={deliveryInfo.phone}
                  onChange={handleDeliveryChange}
                  placeholder={t('phone')}
                  required
                />
              </div>
            </section>

            {/* Payment Method */}
            <section className="form-section">
              <h2>{t('selectPaymentMethod')}</h2>
              <div className="payment-options">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>{t('onlinePayment')}</span>
                </label>

                <label className="radio-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={paymentMethod === 'cash'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>{t('cashOnDelivery')}</span>
                </label>
              </div>
            </section>

            {/* Card Payment */}
            {paymentMethod === 'online' && (
              <section className="form-section">
                <h2>{t('paymentDetails')}</h2>
                <div className="form-group">
                  <label>{t('cardNumber')}</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={cardInfo.cardNumber}
                    onChange={handleCardChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>{t('expiryDate')}</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={cardInfo.expiryDate}
                      onChange={handleCardChange}
                      placeholder="MM/YY"
                      maxLength="5"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>{t('cvv')}</label>
                    <input
                      type="text"
                      name="cvv"
                      value={cardInfo.cvv}
                      onChange={handleCardChange}
                      placeholder="123"
                      maxLength="3"
                      required
                    />
                  </div>
                </div>
              </section>
            )}

            <button type="submit" className="place-order-btn">
              {t('placeOrder')}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h2>{t('orderSummary')}</h2>
          <div className="summary-items">
            {cart.map((item) => (
              <div key={item.id} className="summary-item">
                <span>{item.name} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="summary-total">
            <div className="total-row">
              <span>{t('subtotal')}</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>{t('deliveryFee')}</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="total-row">
              <span>{t('tax')}</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="total-row final">
              <span>{t('finalTotal')}</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
