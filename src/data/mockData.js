import shawarmaImg from '../images/shawarma.jpeg';
import koftaImg from '../images/Kofta.jpeg';
import falafelWrapImg from '../images/Falafel Wrap.jpeg';
import tabboulehImg from '../images/Tabbouleh Salad.jpeg';
import hummusImg from '../images/Hummus Plate.jpeg';
import grilledFishImg from '../images/Grilled Fish.jpeg';
import mixedKebabImg from '../images/Mixed Kebab.jpeg';
import baklavaImg from '../images/Baklava.jpeg';
import lentilSoupImg from '../images/Lentil Soup.jpeg';
import grilledChickenImg from '../images/Grilled Chicken Breast.jpeg';

export const mockProducts = [
  {
    id: 1,
    name: 'Chicken Shawarma',
    nameAr: 'شاورما الدجاج',
    price: 25,
    category: 'Sandwiches',
    categoryAr: 'ساندويتشات',
    image: shawarmaImg,
    description: 'Tender chicken with tahini sauce and fresh vegetables',
    descriptionAr: 'دجاج رقيق مع صلصة الطحينة والخضروات الطازجة',
    inStock: true,
    rating: 4.5
  },
  {
    id: 2,
    name: 'Beef Kofta',
    nameAr: 'كفتة اللحم',
    price: 30,
    category: 'Grilled',
    categoryAr: 'مشويات',
    image: koftaImg,
    description: 'Grilled seasoned beef kofta with hummus and salad',
    descriptionAr: 'كفتة لحم مشوية مع الحمص والسلطة',
    inStock: true,
    rating: 4.8
  },
  {
    id: 3,
    name: 'Falafel Wrap',
    nameAr: 'لفة الفلافل',
    price: 18,
    category: 'Sandwiches',
    categoryAr: 'ساندويتشات',
    image: falafelWrapImg,
    description: 'Crispy falafel with tahini sauce and pickles',
    descriptionAr: 'فلافل مقرمشة مع صلصة الطحينة والمخللات',
    inStock: true,
    rating: 4.3
  },
  {
    id: 4,
    name: 'Tabbouleh Salad',
    nameAr: 'سلطة التبولة',
    price: 22,
    category: 'Salads',
    categoryAr: 'سلطات',
    image: tabboulehImg,
    description: 'Fresh parsley salad with lemon and olive oil',
    descriptionAr: 'سلطة البقدونس الطازجة مع الليمون وزيت الزيتون',
    inStock: true,
    rating: 4.4
  },
  {
    id: 5,
    name: 'Hummus Plate',
    nameAr: 'طبق الحمص',
    price: 16,
    category: 'Appetizers',
    categoryAr: 'مقبلات',
    image: hummusImg,
    description: 'Creamy hummus with pita bread and olives',
    descriptionAr: 'حمص ناعم مع خبز البيتا والزيتون',
    inStock: true,
    rating: 4.6
  },
  {
    id: 6,
    name: 'Grilled Fish',
    nameAr: 'سمك مشوي',
    price: 35,
    category: 'Grilled',
    categoryAr: 'مشويات',
    image: grilledFishImg,
    description: 'Fresh fish grilled with herbs and lemon',
    descriptionAr: 'سمك طازج مشوي مع الأعشاب والليمون',
    inStock: true,
    rating: 4.7
  },
  {
    id: 7,
    name: 'Mixed Kebab',
    nameAr: 'كباب مشكل',
    price: 40,
    category: 'Grilled',
    categoryAr: 'مشويات',
    image: mixedKebabImg,
    description: 'Assorted grilled meats with vegetables',
    descriptionAr: 'لحوم مشوية متنوعة مع الخضروات',
    inStock: true,
    rating: 4.9
  },
  {
    id: 8,
    name: 'Baklava',
    nameAr: 'البقلاوة',
    price: 12,
    category: 'Desserts',
    categoryAr: 'حلويات',
    image: baklavaImg,
    description: 'Flaky pastry with nuts and honey',
    descriptionAr: 'معجنات مقرمشة مع المكسرات والعسل',
    inStock: true,
    rating: 4.5
  },
  {
    id: 9,
    name: 'Lentil Soup',
    nameAr: 'شوربة العدس',
    price: 14,
    category: 'Soups',
    categoryAr: 'شوربات',
    image: lentilSoupImg,
    description: 'Warm lentil soup with vegetables',
    descriptionAr: 'شوربة عدس دافئة مع الخضروات',
    inStock: true,
    rating: 4.4
  },
  {
    id: 10,
    name: 'Grilled Chicken Breast',
    nameAr: 'صدور دجاج مشوية',
    price: 28,
    category: 'Grilled',
    categoryAr: 'مشويات',
    image: grilledChickenImg,
    description: 'Tender grilled chicken breast with garlic sauce',
    descriptionAr: 'صدور دجاج مشوية مع صلصة الثوم',
    inStock: true,
    rating: 4.6
  }
];

export const mockOrders = [
  {
    id: 'ORD-001',
    userId: 1,
    date: new Date('2024-05-08'),
    status: 'delivered',
    items: [
      { id: 1, name: 'Chicken Shawarma', quantity: 2, price: 25 },
      { id: 4, name: 'Tabbouleh Salad', quantity: 1, price: 22 }
    ],
    total: 72,
    paymentMethod: 'online',
    deliveryAddress: '123 Main St, City',
    estimatedDelivery: new Date('2024-05-08')
  },
  {
    id: 'ORD-002',
    userId: 1,
    date: new Date('2024-05-09'),
    status: 'outForDelivery',
    items: [
      { id: 2, name: 'Beef Kofta', quantity: 1, price: 30 },
      { id: 5, name: 'Hummus Plate', quantity: 2, price: 16 }
    ],
    total: 62,
    paymentMethod: 'cash',
    deliveryAddress: '123 Main St, City',
    estimatedDelivery: new Date('2024-05-09')
  },
  {
    id: 'ORD-003',
    userId: 1,
    date: new Date('2024-05-10'),
    status: 'preparing',
    items: [
      { id: 7, name: 'Mixed Kebab', quantity: 1, price: 40 },
      { id: 8, name: 'Baklava', quantity: 1, price: 12 }
    ],
    total: 52,
    paymentMethod: 'online',
    deliveryAddress: '123 Main St, City',
    estimatedDelivery: new Date('2024-05-10')
  }
];
