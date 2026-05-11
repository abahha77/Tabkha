export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const formatPrice = (price) => {
  return `$${price.toFixed(2)}`;
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const getOrderStatusColor = (status) => {
  const colors = {
    pending: '#FFA500',
    confirmed: '#4CAF50',
    preparing: '#2196F3',
    outForDelivery: '#FF6F00',
    delivered: '#008000'
  };
  return colors[status] || '#666';
};

export const calculateTax = (subtotal, taxRate = 0.1) => {
  return subtotal * taxRate;
};

export const calculateDeliveryFee = (subtotal) => {
  if (subtotal < 20) return 5;
  if (subtotal < 50) return 3;
  return 0;
};

export const calculateTotal = (subtotal) => {
  const tax = calculateTax(subtotal);
  const deliveryFee = calculateDeliveryFee(subtotal);
  return subtotal + tax + deliveryFee;
};

export const generateOrderId = () => {
  return `ORD-${Date.now().toString().slice(-6)}`;
};
