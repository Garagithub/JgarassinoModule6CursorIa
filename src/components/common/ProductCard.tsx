import React, { useState } from 'react';
import { StarRating } from './StarRating';
import type { Product, ProductCardAction } from '../../types/product';

interface ProductCardProps {
  product: Product;
  actions?: ProductCardAction;
  layout?: 'vertical' | 'horizontal';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  actions,
  layout = 'vertical',
}) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const {
    title,
    description,
    price,
    originalPrice,
    currency = '$',
    image,
    rating,
    reviewCount,
    category,
    inStock = true,
    badge,
    discount,
  } = product;

  const { onAddToCart, onImageClick, onTitleClick, onWishlist } = actions || {};

  const handleAddToCart = async () => {
    if (!inStock || isAddingToCart) return;

    setIsAddingToCart(true);
    onAddToCart?.(product);

    // Simulate API call
    setTimeout(() => {
      setIsAddingToCart(false);
    }, 800);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    onWishlist?.(product);
  };

  const handleImageClick = () => {
    onImageClick?.(product);
  };

  const handleTitleClick = () => {
    onTitleClick?.(product);
  };

  const isHorizontal = layout === 'horizontal';

  return (
    <article
      className={`group bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl ${
        isHorizontal ? 'flex flex-col sm:flex-row' : 'flex flex-col'
      } ${!inStock ? 'opacity-75' : ''}`}
      role="article"
      aria-label={`Product: ${title}`}
    >
      {/* Image Section */}
      <div
        className={`relative overflow-hidden bg-gray-100 ${
          isHorizontal ? 'sm:w-1/3 h-48 sm:h-auto' : 'w-full h-64'
        }`}
      >
        {/* Image */}
        <button
          onClick={handleImageClick}
          className="w-full h-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
          aria-label={`View details for ${title}`}
        >
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
          {!imageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          )}
        </button>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted}
        >
          <svg
            className={`w-5 h-5 transition-colors ${
              isWishlisted ? 'text-red-500 fill-current' : 'text-gray-400'
            }`}
            fill={isWishlisted ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {/* Badge */}
        {badge && (
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full shadow-md">
              {badge}
            </span>
          </div>
        )}

        {/* Discount Badge */}
        {discount && discount > 0 && (
          <div className="absolute bottom-3 left-3">
            <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-md">
              -{discount}% OFF
            </span>
          </div>
        )}

        {/* Out of Stock Overlay */}
        {!inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="px-4 py-2 bg-white text-gray-900 font-bold rounded-lg">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className={`p-5 flex flex-col ${isHorizontal ? 'sm:w-2/3' : 'flex-1'}`}>
        {/* Category */}
        {category && (
          <span className="text-xs text-blue-600 font-semibold uppercase tracking-wide mb-2">
            {category}
          </span>
        )}

        {/* Title */}
        <button
          onClick={handleTitleClick}
          className="text-left focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
        >
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {title}
          </h3>
        </button>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-grow">
          {description}
        </p>

        {/* Rating */}
        <div className="mb-4">
          <StarRating rating={rating} reviewCount={reviewCount} size="sm" />
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between mt-auto">
          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {currency}{price.toFixed(2)}
            </span>
            {originalPrice && originalPrice > price && (
              <span className="text-sm text-gray-500 line-through">
                {currency}{originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!inStock || isAddingToCart}
            className={`
              px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
              ${
                !inStock
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : isAddingToCart
                  ? 'bg-green-500 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
              }
            `}
            aria-label={`Add ${title} to cart`}
            aria-live="polite"
          >
            {isAddingToCart ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Added
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Add to Cart
              </span>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
