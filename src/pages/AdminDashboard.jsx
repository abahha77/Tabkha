import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { mockProducts } from '../data/mockData';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { t, isArabic } = useLanguage();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders');
  const [products, setProducts] = useState(mockProducts);
  const [orders, setOrders] = useState([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    image: ''
  });

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
      return;
    }
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(allOrders);
  }, [user, navigate]);

  const handleProductFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(products.map(p =>
        p.id === editingProduct.id
          ? { ...p, ...formData }
          : p
      ));
      setEditingProduct(null);
    } else {
      const newProduct = {
        id: Math.max(...products.map(p => p.id), 0) + 1,
        ...formData,
        nameAr: formData.name,
        descriptionAr: formData.description,
        categoryAr: formData.category,
        price: parseFloat(formData.price),
        inStock: true,
        rating: 4.5
      };
      setProducts([...products, newProduct]);
    }
    setFormData({ name: '', category: '', price: '', description: '', image: '' });
    setShowProductForm(false);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description,
      image: product.image
    });
    setShowProductForm(true);
  };

  const handleDeleteProduct = (productId) => {
    if (confirm(t('confirmDelete'))) {
      setProducts(products.filter(p => p.id !== productId));
    }
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    const updated = allOrders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    localStorage.setItem('orders', JSON.stringify(updated));
  };

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  return (
    <div className={`admin-dashboard ${isArabic ? 'rtl' : 'ltr'}`}>
      <h1>{t('adminDashboard')}</h1>

      {/* Dashboard Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{t('totalOrders')}</h3>
          <p className="stat-value">{totalOrders}</p>
        </div>
        <div className="stat-card">
          <h3>{t('pendingOrders')}</h3>
          <p className="stat-value">{pendingOrders}</p>
        </div>
        <div className="stat-card">
          <h3>{t('totalProducts')}</h3>
          <p className="stat-value">{products.length}</p>
        </div>
        <div className="stat-card">
          <h3>{t('revenue')}</h3>
          <p className="stat-value">${totalRevenue.toFixed(2)}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          {t('manageOrders')}
        </button>
        <button
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          {t('manageProducts')}
        </button>
      </div>

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="tab-content">
          <h2>{t('allOrders')}</h2>
          <div className="orders-table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>{t('orderId')}</th>
                  <th>{t('customer')}</th>
                  <th>{t('date')}</th>
                  <th>{t('total')}</th>
                  <th>{t('status')}</th>
                  <th>{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.userId}</td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
                    <td>${order.total.toFixed(2)}</td>
                    <td>
                      <select
                        className={`status-select ${order.status}`}
                        value={order.status}
                        onChange={(e) =>
                          handleUpdateOrderStatus(order.id, e.target.value)
                        }
                      >
                        <option value="pending">{t('pending')}</option>
                        <option value="confirmed">{t('confirmed')}</option>
                        <option value="preparing">{t('preparing')}</option>
                        <option value="outForDelivery">{t('outForDelivery')}</option>
                        <option value="delivered">{t('delivered')}</option>
                      </select>
                    </td>
                    <td>
                      <button className="view-btn">{t('viewDetails')}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div className="tab-content">
          <div className="products-header">
            <h2>{t('allProducts')}</h2>
            <button
              className="add-btn"
              onClick={() => {
                setEditingProduct(null);
                setFormData({ name: '', category: '', price: '', description: '', image: '' });
                setShowProductForm(!showProductForm);
              }}
            >
              {showProductForm ? t('cancel') : t('addProduct')}
            </button>
          </div>

          {showProductForm && (
            <form className="product-form" onSubmit={handleAddProduct}>
              <div className="form-row">
                <div className="form-group">
                  <label>{t('productName')}</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleProductFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>{t('productCategory')}</label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleProductFormChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{t('productPrice')}</label>
                  <input
                    type="number"
                    name="price"
                    step="0.01"
                    value={formData.price}
                    onChange={handleProductFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>{t('image')}</label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleProductFormChange}
                    placeholder="Image URL"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>{t('productDescription')}</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleProductFormChange}
                  rows="3"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                {editingProduct ? t('updateProduct') : t('addProduct')}
              </button>
            </form>
          )}

          <div className="products-table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>{t('name')}</th>
                  <th>{t('category')}</th>
                  <th>{t('price')}</th>
                  <th>{t('description')}</th>
                  <th>{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>${product.price}</td>
                    <td>{product.description.substring(0, 30)}...</td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEditProduct(product)}
                      >
                        {t('edit')}
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        {t('delete')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
