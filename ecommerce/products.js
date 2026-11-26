/**
 * Seed Product Catalog
 * Pre-populated realistic catalog items with high-resolution imagery and specs
 */

const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Aura Pro Wireless Headphones',
    category: 'Audio',
    price: 249.99,
    originalPrice: 299.99,
    rating: 4.8,
    reviewsCount: 142,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    description: 'Industry-leading noise cancellation with spatial audio, 40-hour battery life, and ultra-plush memory foam earcups.',
    featured: true,
    tags: ['Best Seller', 'Wireless', 'Noise Cancelling']
  },
  {
    id: 'prod-2',
    name: 'Minimalist Chrono Watch',
    category: 'Accessories',
    price: 159.00,
    originalPrice: 199.00,
    rating: 4.7,
    reviewsCount: 89,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    description: 'Sleek brushed stainless steel case with sapphire crystal glass and interchangeable genuine Italian leather strap.',
    featured: true,
    tags: ['Minimalist', 'Water Resistant']
  },
  {
    id: 'prod-3',
    name: 'Mechanical Tactile Keyboard',
    category: 'Electronics',
    price: 119.50,
    originalPrice: 139.50,
    rating: 4.9,
    reviewsCount: 230,
    stock: 25,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80',
    description: 'Hot-swappable mechanical switches, custom sound-dampening foam, per-key RGB backlighting, and Bluetooth 5.2 connectivity.',
    featured: true,
    tags: ['Hot-swap', 'RGB', 'Bluetooth']
  },
  {
    id: 'prod-4',
    name: 'Ergonomic Desk Lumbar Chair',
    category: 'Home & Office',
    price: 329.00,
    originalPrice: 389.00,
    rating: 4.6,
    reviewsCount: 76,
    stock: 7,
    image: 'https://images.unsplash.com/photo-1580481077195-c3a821a58875?w=800&q=80',
    description: 'Adaptive breathable mesh backrest with 4D adjustable armrests, synchronized tilt mechanism, and pneumatic height control.',
    featured: false,
    tags: ['Ergonomic', 'Mesh']
  },
  {
    id: 'prod-5',
    name: 'Ultra-lightweight Running Sneakers',
    category: 'Footwear',
    price: 129.99,
    originalPrice: 149.99,
    rating: 4.5,
    reviewsCount: 115,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    description: 'Engineered breathable knit upper with high-rebound responsive foam sole for effortless everyday runs and workouts.',
    featured: true,
    tags: ['Breathable', 'Cushioned']
  },
  {
    id: 'prod-6',
    name: 'Smart Ambient LED Desk Lamp',
    category: 'Home & Office',
    price: 64.00,
    originalPrice: 79.00,
    rating: 4.7,
    reviewsCount: 64,
    stock: 22,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
    description: 'Touch-sensitive dimmer with 5 color temperatures, wireless Qi phone charging base, and glare-free asymmetric optical design.',
    featured: false,
    tags: ['Wireless Charging', 'LED']
  },
  {
    id: 'prod-7',
    name: 'Insulated Thermal Bottle (750ml)',
    category: 'Accessories',
    price: 34.99,
    originalPrice: 42.00,
    rating: 4.9,
    reviewsCount: 310,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80',
    description: 'Double-wall vacuum insulation keeps drinks ice cold for 24 hours or piping hot for 12 hours. BPA-free powder coat finish.',
    featured: false,
    tags: ['Eco-friendly', 'Insulated']
  },
  {
    id: 'prod-8',
    name: 'Everyday Canvas Commuter Backpack',
    category: 'Accessories',
    price: 89.00,
    originalPrice: 109.00,
    rating: 4.8,
    reviewsCount: 98,
    stock: 14,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    description: 'Water-resistant waxed canvas with padded 16" laptop sleeve, hidden anti-theft passport pocket, and luggage trolley strap.',
    featured: true,
    tags: ['Laptop Ready', 'Water Resistant']
  }
];

// Available coupon codes
const PROMO_CODES = {
  'SAVE10': { discountPercent: 10, description: '10% off your entire order' },
  'WELCOME20': { discountPercent: 20, description: '20% Welcome discount' },
  'FREESHIP': { freeShipping: true, description: 'Free Express Shipping' }
};
