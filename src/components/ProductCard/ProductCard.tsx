import { Link } from 'react-router-dom';
import { Product } from '../../types/product';

export type ProductCardProps = Partial<Product> & {
  category: string;
  name: string;
  slug: string;
  price: string;
  image: string;
  rating: string | number;
  originalPrice?: string;
  discountPercentage?: number;
  featured?: boolean;
  onAddToCart?: () => void;
  onAddToWishlist?: () => void;
  isWishlisted?: boolean;
  cartQuantity?: number;
  onUpdateQuantity?: (delta: number) => void;
};

function Stars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.4;
  
  return (
    <div className="card-stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < fullStars) {
          return <span key={i} className="star full">★</span>;
        } else if (i === fullStars && hasHalf) {
          return <span key={i} className="star half">★</span>;
        } else {
          return <span key={i} className="star empty">☆</span>;
        }
      })}
    </div>
  );
}

export default function ProductCard({
  category,
  name,
  slug,
  price,
  image,
  rating,
  originalPrice,
  discountPercentage,
  featured = false,
  onAddToCart,
  onAddToWishlist,
  isWishlisted = false,
  cartQuantity = 0,
  onUpdateQuantity,
}: ProductCardProps) {
  const numericRating = typeof rating === 'number' ? rating : parseFloat(rating) || 4.5;

  return (
    <article className={`product-card ${featured ? 'featured' : ''}`}>
      {discountPercentage && discountPercentage > 0 ? (
        <span className="badge discount-badge">{discountPercentage}% OFF</span>
      ) : featured ? (
        <span className="badge featured-badge">Top Rated</span>
      ) : null}

      <button
        className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
        type="button"
        aria-label={isWishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onAddToWishlist?.();
        }}
      >
        {isWishlisted ? '♥' : '♡'}
      </button>

      <Link className="product-image-wrap" to={`/product/${slug}`}>
        <img src={image} alt={name} className="product-img" loading="lazy" />
      </Link>

      <div className="product-content">
        <span className="product-category">{category}</span>
        <Link className="product-title-link" to={`/product/${slug}`}>
          <h4 title={name}>{name}</h4>
        </Link>

        <div className="product-price-row">
          <span className="product-price">{price}</span>
          {originalPrice && <span className="product-original-price">{originalPrice}</span>}
        </div>

        <div className="product-meta">
          <Stars rating={numericRating} />
          <span className="rating-count">({numericRating})</span>
        </div>

        <div className="product-actions">
          {cartQuantity > 0 ? (
            <div className="card-cart-controls">
              <div className="card-quantity-control" onClick={(e) => e.preventDefault()}>
                <button
                  type="button"
                  className="quantity-btn minus"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onUpdateQuantity?.(-1);
                  }}
                >
                  −
                </button>
                <span className="quantity-display">{cartQuantity}</span>
                <button
                  type="button"
                  className="quantity-btn plus"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onUpdateQuantity?.(1);
                  }}
                >
                  +
                </button>
              </div>
              <Link
                to="/cart"
                className="card-place-order-btn"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                Place Order
              </Link>
            </div>
          ) : (
            <button
              className="add-cart-btn"
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onAddToCart?.();
              }}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
