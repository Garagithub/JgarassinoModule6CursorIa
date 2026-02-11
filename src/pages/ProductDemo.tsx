import React, { useState } from 'react';
import { ProductCard } from '../components/common/ProductCard';
import type { Product } from '../types/product';

export const ProductDemo: React.FC = () => {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState<string[]>([]);

  // Sample products demonstrating different features
  const products: Product[] = [
    {
      id: '1',
      title: 'Premium Wireless Headphones',
      description: 'High-quality noise-cancelling headphones with 30-hour battery life and premium sound quality.',
      price: 199.99,
      originalPrice: 299.99,
      currency: '$',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      rating: 4.8,
      reviewCount: 1247,
      category: 'Electronics',
      inStock: true,
      badge: 'Bestseller',
      discount: 33,
    },
    {
      id: '2',
      title: 'Smart Watch Pro',
      description: 'Advanced fitness tracking, heart rate monitor, GPS, and water-resistant design perfect for athletes.',
      price: 349.99,
      currency: '$',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      rating: 4.6,
      reviewCount: 892,
      category: 'Wearables',
      inStock: true,
      badge: 'New',
    },
    {
      id: '3',
      title: 'Minimalist Leather Wallet',
      description: 'Handcrafted genuine leather wallet with RFID protection and slim design for modern lifestyle.',
      price: 49.99,
      originalPrice: 79.99,
      currency: '$',
      image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop',
      rating: 4.9,
      reviewCount: 2341,
      category: 'Accessories',
      inStock: true,
      discount: 37,
    },
    {
      id: '4',
      title: 'Ergonomic Office Chair',
      description: 'Professional office chair with lumbar support, adjustable height, and premium mesh fabric.',
      price: 299.99,
      currency: '$',
      image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500&h=500&fit=crop',
      rating: 4.7,
      reviewCount: 567,
      category: 'Furniture',
      inStock: false,
    },
    {
      id: '5',
      title: 'Portable Bluetooth Speaker',
      description: '360° sound, waterproof IPX7, 24-hour battery life, and powerful bass for any adventure.',
      price: 89.99,
      originalPrice: 129.99,
      currency: '$',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop',
      rating: 4.5,
      reviewCount: 1834,
      category: 'Audio',
      inStock: true,
      badge: 'Sale',
      discount: 31,
    },
    {
      id: '6',
      title: 'Mechanical Gaming Keyboard',
      description: 'RGB backlit mechanical keyboard with custom switches, programmable keys, and wrist rest.',
      price: 159.99,
      currency: '$',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop',
      rating: 4.8,
      reviewCount: 923,
      category: 'Gaming',
      inStock: true,
    },
    {
      id: '7',
      title: 'Stainless Steel Water Bottle',
      description: 'Double-wall insulated bottle keeps drinks cold for 24h or hot for 12h. BPA-free and eco-friendly.',
      price: 34.99,
      currency: '$',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop',
      rating: 4.7,
      reviewCount: 3421,
      category: 'Lifestyle',
      inStock: true,
      badge: 'Eco-Friendly',
    },
    {
      id: '8',
      title: 'Professional Camera Lens',
      description: '50mm f/1.8 prime lens with fast autofocus, stunning bokeh, and perfect for portraits.',
      price: 449.99,
      originalPrice: 549.99,
      currency: '$',
      image: 'https://images.unsplash.com/photo-1606240724602-5f30f36a49e7?w=500&h=500&fit=crop',
      rating: 4.9,
      reviewCount: 678,
      category: 'Photography',
      inStock: true,
      discount: 18,
    },
  ];

  const handleAddToCart = (product: Product) => {
    setCartCount((prev) => prev + 1);
    setCartItems((prev) => [...prev, product.title]);
    
    // Show notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in-down';
    notification.textContent = `Added "${product.title}" to cart!`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  const handleImageClick = (product: Product) => {
    alert(`Opening product details for: ${product.title}`);
  };

  const handleTitleClick = (product: Product) => {
    alert(`Navigating to: ${product.title}`);
  };

  const handleWishlist = (product: Product) => {
    console.log('Wishlist toggled for:', product.title);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">
            Product Card Component
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A fully-featured e-commerce product card with animations, accessibility, and responsive design
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              TypeScript
            </span>
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
              Tailwind CSS
            </span>
            <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              Accessible
            </span>
            <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full text-sm font-semibold">
              Animations
            </span>
          </div>
        </div>

        {/* Cart Summary */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-4 rounded-lg">
              <svg
                className="w-8 h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Shopping Cart</h3>
              <p className="text-gray-600">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} added
              </p>
            </div>
          </div>
          {cartCount > 0 && (
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              View Cart
            </button>
          )}
        </div>

        {/* Product Grid */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                actions={{
                  onAddToCart: handleAddToCart,
                  onImageClick: handleImageClick,
                  onTitleClick: handleTitleClick,
                  onWishlist: handleWishlist,
                }}
              />
            ))}
          </div>
        </section>

        {/* Features Grid */}
        <section className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Component Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon="🎨"
              title="Smooth Animations"
              description="Image zoom on hover, loading states, and smooth transitions throughout"
            />
            <FeatureCard
              icon="♿"
              title="Accessible"
              description="WCAG 2.1 AA compliant with ARIA labels, keyboard navigation, and screen reader support"
            />
            <FeatureCard
              icon="📱"
              title="Responsive"
              description="Works perfectly on all devices from mobile to desktop with adaptive layouts"
            />
            <FeatureCard
              icon="⭐"
              title="Star Ratings"
              description="Visual star ratings with half-star support and review count display"
            />
            <FeatureCard
              icon="❤️"
              title="Wishlist"
              description="One-click wishlist functionality with animated heart icon"
            />
            <FeatureCard
              icon="🏷️"
              title="Badges & Discounts"
              description="Support for product badges (New, Sale, Bestseller) and discount percentages"
            />
            <FeatureCard
              icon="💰"
              title="Price Display"
              description="Original and sale price with automatic discount calculation"
            />
            <FeatureCard
              icon="🛒"
              title="Add to Cart"
              description="Interactive add to cart button with loading state and success feedback"
            />
            <FeatureCard
              icon="📦"
              title="Stock Status"
              description="Visual indicators for out-of-stock items with disabled interactions"
            />
          </div>
        </section>

        {/* Code Example */}
        <section className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Quick Start</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">1. Import components</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`import { ProductCard } from './components/common';
import type { Product } from './types/product';`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">2. Define product data</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`const product: Product = {
  id: '1',
  title: 'Premium Wireless Headphones',
  description: 'High-quality noise-cancelling headphones...',
  price: 199.99,
  originalPrice: 299.99,
  image: 'https://example.com/image.jpg',
  rating: 4.8,
  reviewCount: 1247,
  category: 'Electronics',
  badge: 'Bestseller',
  discount: 33,
};`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">3. Use the component</h3>
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
{`<ProductCard
  product={product}
  actions={{
    onAddToCart: handleAddToCart,
    onImageClick: handleImageClick,
    onWishlist: handleWishlist,
  }}
/>`}
              </pre>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Demo Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard label="Total Products" value={products.length} icon="📦" />
            <StatCard label="In Stock" value={products.filter((p) => p.inStock).length} icon="✓" />
            <StatCard label="On Sale" value={products.filter((p) => p.discount).length} icon="🏷️" />
            <StatCard label="Cart Items" value={cartCount} icon="🛒" />
          </div>
        </section>
      </div>
    </div>
  );
};

// Helper Components
interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all">
    <div className="text-4xl mb-3">{icon}</div>
    <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

interface StatCardProps {
  label: string;
  value: number;
  icon: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon }) => (
  <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
    <div className="text-3xl mb-2">{icon}</div>
    <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
    <div className="text-sm text-gray-600">{label}</div>
  </div>
);
