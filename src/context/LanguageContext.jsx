import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'en';
  });

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const translations = {
    en: {
      // Common
      home: 'Home',
      menu: 'Menu',
      cart: 'Cart',
      profile: 'Profile',
      logout: 'Logout',
      login: 'Login',
      signup: 'Sign Up',
      language: 'Language',
      search: 'Search',
      filter: 'Filter',
      price: 'Price',
      quantity: 'Quantity',
      total: 'Total',
      add: 'Add',
      remove: 'Remove',
      update: 'Update',
      cancel: 'Cancel',
      submit: 'Submit',
      
      // Navigation
      order: 'Order',
      orders: 'Orders',
      admin: 'Admin Dashboard',
      dashboard: 'Dashboard',
      
      // Menu
      categories: 'Categories',
      all: 'All',
      description: 'Description',
      addToCart: 'Add to Cart',
      inStock: 'In Stock',
      outOfStock: 'Out of Stock',
      
      // Cart
      emptyCart: 'Your cart is empty',
      continueShop: 'Continue Shopping',
      checkout: 'Checkout',
      subtotal: 'Subtotal',
      deliveryFee: 'Delivery Fee',
      tax: 'Tax',
      finalTotal: 'Final Total',
      
      // Payment
      selectPaymentMethod: 'Select Payment Method',
      onlinePayment: 'Online Payment',
      cashOnDelivery: 'Cash on Delivery',
      paymentDetails: 'Payment Details',
      cardNumber: 'Card Number',
      expiryDate: 'Expiry Date',
      cvv: 'CVV',
      
      // Order
      orderConfirmation: 'Order Confirmation',
      orderId: 'Order ID',
      orderDate: 'Order Date',
      deliveryAddress: 'Delivery Address',
      estimatedDelivery: 'Estimated Delivery',
      orderStatus: 'Order Status',
      pending: 'Pending',
      confirmed: 'Confirmed',
      preparing: 'Preparing',
      outForDelivery: 'Out for Delivery',
      delivered: 'Delivered',
      
      // Auth
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      fullName: 'Full Name',
      phone: 'Phone',
      address: 'Address',
      city: 'City',
      zipCode: 'Zip Code',
      invalidEmail: 'Invalid email',
      passwordMismatch: 'Passwords do not match',
      loginSuccess: 'Login successful',
      signupSuccess: 'Account created successfully',
      
      // Admin
      products: 'Products',
      addProduct: 'Add Product',
      editProduct: 'Edit Product',
      deleteProduct: 'Delete Product',
      manageProducts: 'Manage Products',
      manageOrders: 'Manage Orders',
      sales: 'Sales',
      revenue: 'Revenue',
      customers: 'Customers',
      name: 'Name',
      category: 'Category',
      image: 'Image',
      actions: 'Actions',
      edit: 'Edit',
      delete: 'Delete',
      save: 'Save',
      productName: 'Product Name',
      productCategory: 'Product Category',
      productPrice: 'Product Price',
      productDescription: 'Product Description',
      
      // Messages
      success: 'Success',
      error: 'Error',
      warning: 'Warning',
      loading: 'Loading...',
      noResults: 'No results found',
      confirmDelete: 'Are you sure you want to delete this item?',
      
      // Footer
      about: 'About',
      contact: 'Contact',
      terms: 'Terms & Conditions',
      privacy: 'Privacy Policy',
      followUs: 'Follow Us',
      
      // Home Page
      welcome: 'Welcome to Tabkha',
      heroSubtitle: 'Order delicious food online and get it delivered to your door',
      orderNow: 'Order Now',
      whyChooseUs: 'Why Choose Us?',
      fastDelivery: 'Fast Delivery',
      fastDeliveryDesc: 'Get your food delivered in 30-45 minutes',
      freshFood: 'Fresh Food',
      freshFoodDesc: 'We prepare fresh food daily with quality ingredients',
      easyPayment: 'Easy Payment',
      easyPaymentDesc: 'Multiple payment options for your convenience',
      qualityService: 'Quality Service',
      qualityServiceDesc: 'Best customer service and support team',
      featuredProducts: 'Featured Products',
      viewAll: 'View All Products',
      howItWorks: 'How It Works?',
      selectFood: 'Select Food',
      selectFoodDesc: 'Browse our menu and select your favorite dishes',
      addToCartDesc: 'Add items to your shopping cart',
      checkoutDesc: 'Proceed to checkout and enter delivery details',
      trackOrder: 'Track Your Order',
      trackOrderDesc: 'Monitor your order status in real-time',
      
      // Orders Page
      noOrders: 'You have no orders yet',
      startShopping: 'Start Shopping',
      viewDetails: 'View Details',
      items: 'Items',
      more: 'more',
      orderSummary: 'Order Summary',
      
      // Checkout
      placeOrder: 'Place Order',
      fillAllFields: 'Please fill all required fields',
      
      // Order Confirmation
      orderItems: 'Order Items',
      paymentMethod: 'Payment Method',
      continueShopping: 'Continue Shopping',
      
      // Admin Dashboard
      adminDashboard: 'Admin Dashboard',
      totalOrders: 'Total Orders',
      pendingOrders: 'Pending Orders',
      totalProducts: 'Total Products',
      allOrders: 'All Orders',
      allProducts: 'All Products',
      customer: 'Customer',
      date: 'Date',
      status: 'Status',
      updateProduct: 'Update Product',
      
      // Auth Pages
      adminLogin: 'Admin Login',
      dontHaveAccount: 'Don\'t have an account?',
      alreadyHaveAccount: 'Already have an account?',
      passwordMinLength: 'Password must be at least 6 characters',
      clearCart: 'Clear Cart'
    },
    ar: {
      // Common
      home: 'الرئيسية',
      menu: 'القائمة',
      cart: 'سلة التسوق',
      profile: 'الملف الشخصي',
      logout: 'تسجيل الخروج',
      login: 'تسجيل الدخول',
      signup: 'إنشاء حساب',
      language: 'اللغة',
      search: 'بحث',
      filter: 'تصفية',
      price: 'السعر',
      quantity: 'الكمية',
      total: 'المجموع',
      add: 'إضافة',
      remove: 'حذف',
      update: 'تحديث',
      cancel: 'إلغاء',
      submit: 'إرسال',
      
      // Navigation
      order: 'الطلب',
      orders: 'الطلبات',
      admin: 'لوحة التحكم',
      dashboard: 'لوحة التحكم',
      
      // Menu
      categories: 'الفئات',
      all: 'الكل',
      description: 'الوصف',
      addToCart: 'أضف إلى السلة',
      inStock: 'في المخزن',
      outOfStock: 'غير متوفر',
      
      // Cart
      emptyCart: 'سلتك فارغة',
      continueShop: 'تابع التسوق',
      checkout: 'الدفع',
      subtotal: 'المجموع الجزئي',
      deliveryFee: 'رسوم التوصيل',
      tax: 'الضريبة',
      finalTotal: 'المجموع النهائي',
      
      // Payment
      selectPaymentMethod: 'اختر طريقة الدفع',
      onlinePayment: 'الدفع الإلكتروني',
      cashOnDelivery: 'الدفع عند الاستلام',
      paymentDetails: 'تفاصيل الدفع',
      cardNumber: 'رقم البطاقة',
      expiryDate: 'تاريخ انتهاء الصلاحية',
      cvv: 'CVV',
      
      // Order
      orderConfirmation: 'تأكيد الطلب',
      orderId: 'رقم الطلب',
      orderDate: 'تاريخ الطلب',
      deliveryAddress: 'عنوان التسليم',
      estimatedDelivery: 'التسليم المتوقع',
      orderStatus: 'حالة الطلب',
      pending: 'قيد الانتظار',
      confirmed: 'مؤكد',
      preparing: 'قيد الإعداد',
      outForDelivery: 'في الطريق',
      delivered: 'تم التسليم',
      
      // Auth
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      confirmPassword: 'تأكيد كلمة المرور',
      fullName: 'الاسم الكامل',
      phone: 'الهاتف',
      address: 'العنوان',
      city: 'المدينة',
      zipCode: 'الرمز البريدي',
      invalidEmail: 'بريد إلكتروني غير صحيح',
      passwordMismatch: 'كلمات المرور غير متطابقة',
      loginSuccess: 'تم تسجيل الدخول بنجاح',
      signupSuccess: 'تم إنشاء الحساب بنجاح',
      
      // Admin
      products: 'المنتجات',
      addProduct: 'إضافة منتج',
      editProduct: 'تعديل المنتج',
      deleteProduct: 'حذف المنتج',
      manageProducts: 'إدارة المنتجات',
      manageOrders: 'إدارة الطلبات',
      sales: 'المبيعات',
      revenue: 'الإيرادات',
      customers: 'العملاء',
      name: 'الاسم',
      category: 'الفئة',
      image: 'الصورة',
      actions: 'الإجراءات',
      edit: 'تعديل',
      delete: 'حذف',
      save: 'حفظ',
      productName: 'اسم المنتج',
      productCategory: 'فئة المنتج',
      productPrice: 'سعر المنتج',
      productDescription: 'وصف المنتج',
      
      // Messages
      success: 'نجح',
      error: 'خطأ',
      warning: 'تحذير',
      loading: 'جاري التحميل...',
      noResults: 'لا توجد نتائج',
      confirmDelete: 'هل أنت متأكد من حذف هذا العنصر؟',
      
      // Footer
      about: 'عن',
      contact: 'اتصل',
      terms: 'الشروط والأحكام',
      privacy: 'سياسة الخصوصية',
      followUs: 'تابعنا',
      
      // Home Page
      welcome: 'مرحبا بك في طبخة',
      heroSubtitle: 'اطلب الطعام اللذيذ أون لاين واحصل عليه في باب منزلك',
      orderNow: 'اطلب الآن',
      whyChooseUs: 'لماذا تختارنا؟',
      fastDelivery: 'توصيل سريع',
      fastDeliveryDesc: 'احصل على طعامك في غضون 30-45 دقيقة',
      freshFood: 'طعام طازج',
      freshFoodDesc: 'نحضر طعاما طازجا يوميا بمكونات عالية الجودة',
      easyPayment: 'دفع سهل',
      easyPaymentDesc: 'خيارات دفع متعددة لراحتك',
      qualityService: 'خدمة ممتازة',
      qualityServiceDesc: 'أفضل خدمة عملاء وفريق الدعم',
      featuredProducts: 'المنتجات المميزة',
      viewAll: 'عرض جميع المنتجات',
      howItWorks: 'كيف يعمل؟',
      selectFood: 'اختر الطعام',
      selectFoodDesc: 'تصفح قائمتنا واختر أطباقك المفضلة',
      addToCartDesc: 'أضف العناصر إلى عربة التسوق الخاصة بك',
      checkoutDesc: 'انتقل إلى الدفع وأدخل تفاصيل التسليم',
      trackOrder: 'تتبع طلبك',
      trackOrderDesc: 'راقب حالة طلبك في الوقت الفعلي',
      
      // Orders Page
      noOrders: 'ليس لديك طلبات حتى الآن',
      startShopping: 'ابدأ التسوق',
      viewDetails: 'عرض التفاصيل',
      items: 'عناصر',
      more: 'أكثر',
      orderSummary: 'ملخص الطلب',
      
      // Checkout
      placeOrder: 'تأكيد الطلب',
      fillAllFields: 'يرجى ملء جميع الحقول المطلوبة',
      
      // Order Confirmation
      orderItems: 'عناصر الطلب',
      paymentMethod: 'طريقة الدفع',
      continueShopping: 'تابع التسوق',
      
      // Admin Dashboard
      adminDashboard: 'لوحة تحكم المسؤول',
      totalOrders: 'إجمالي الطلبات',
      pendingOrders: 'الطلبات المعلقة',
      totalProducts: 'إجمالي المنتجات',
      allOrders: 'جميع الطلبات',
      allProducts: 'جميع المنتجات',
      customer: 'العميل',
      date: 'التاريخ',
      status: 'الحالة',
      updateProduct: 'تحديث المنتج',
      
      // Auth Pages
      adminLogin: 'تسجيل دخول المسؤول',
      dontHaveAccount: 'ليس لديك حساب؟',
      alreadyHaveAccount: 'هل لديك حساب بالفعل؟',
      passwordMinLength: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل',
      clearCart: 'مسح السلة'
    }
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, isArabic: language === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
