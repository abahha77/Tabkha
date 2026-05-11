import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { formatDate } from '../utils/helpers';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const { t, isArabic } = useLanguage();

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const foundOrder = orders.find(o => o.id === orderId);
    setOrder(foundOrder);
  }, [orderId]);

  if (!order) {
    return <div className={`confirmation-page ${isArabic ? 'rtl' : 'ltr'}`}>{t('loading')}</div>;
  }

  return (
    <div className={`confirmation-page ${isArabic ? 'rtl' : 'ltr'}`}>
      <div className="confirmation-container">
        <div className="success-icon">✓</div>
        <h1>{t('orderConfirmation')}</h1>

        <div className="order-details">
          <div className="detail-item">
            <span className="label">{t('orderId')}</span>
            <span className="value">{order.id}</span>
          </div>

          <div className="detail-item">
            <span className="label">{t('orderDate')}</span>
            <span className="value">{formatDate(order.date)}</span>
          </div>

          <div className="detail-item">
            <span className="label">{t('orderStatus')}</span>
            <span className={`status ${order.status}`}>{t(order.status)}</span>
          </div>
        </div>

        <div className="order-items">
          <h2>{t('orderItems')}</h2>
          <table className="items-table">
            <thead>
              <tr>
                <th>{t('name')}</th>
                <th>{t('quantity')}</th>
                <th>{t('price')}</th>
                <th>{t('total')}</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="order-summary">
          <div className="summary-row">
            <span>{t('finalTotal')}</span>
            <span className="total">${order.total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>{t('paymentMethod')}</span>
            <span>{order.paymentMethod === 'online' ? t('onlinePayment') : t('cashOnDelivery')}</span>
          </div>
        </div>

        <div className="delivery-info">
          <h2>{t('deliveryAddress')}</h2>
          <p>{order.deliveryInfo.address}</p>
          <p>{order.deliveryInfo.city}, {order.deliveryInfo.zipCode}</p>
          <p>{t('phone')}: {order.deliveryInfo.phone}</p>
        </div>

        <div className="action-buttons">
          <Link to="/orders" className="btn btn-primary">
            {t('viewOrders')}
          </Link>
          <Link to="/menu" className="btn btn-secondary">
            {t('continueShopping')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
