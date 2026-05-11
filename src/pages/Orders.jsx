import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { formatDate, getOrderStatusColor } from '../utils/helpers';
import './Orders.css';

const Orders = () => {
  const { user } = useAuth();
  const { t, isArabic } = useLanguage();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const userOrders = allOrders.filter(order => order.userId === user.id);
    setOrders(userOrders);
  }, [user]);

  return (
    <div className={`orders-page ${isArabic ? 'rtl' : 'ltr'}`}>
      <h1>{t('orders')}</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <p>{t('noOrders')}</p>
          <Link to="/menu" className="shop-btn">
            {t('startShopping')}
          </Link>
        </div>
      ) : (
        <div className="orders-container">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>{order.id}</h3>
                  <p className="order-date">{formatDate(order.date)}</p>
                </div>
                <div
                  className="order-status"
                  style={{ backgroundColor: getOrderStatusColor(order.status) }}
                >
                  {t(order.status)}
                </div>
              </div>

              <div className="order-details">
                <div className="detail">
                  <span className="label">{t('items')}</span>
                  <span className="value">{order.items.length}</span>
                </div>
                <div className="detail">
                  <span className="label">{t('total')}</span>
                  <span className="value">${order.total.toFixed(2)}</span>
                </div>
                <div className="detail">
                  <span className="label">{t('paymentMethod')}</span>
                  <span className="value">
                    {order.paymentMethod === 'online'
                      ? t('onlinePayment')
                      : t('cashOnDelivery')}
                  </span>
                </div>
              </div>

              <div className="order-items-preview">
                {order.items.slice(0, 3).map((item) => (
                  <span key={item.id} className="item-chip">
                    {item.name}
                  </span>
                ))}
                {order.items.length > 3 && (
                  <span className="item-chip">
                    +{order.items.length - 3} {t('more')}
                  </span>
                )}
              </div>

              <Link to={`/order-confirmation/${order.id}`} className="view-btn">
                {t('viewDetails')}
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
