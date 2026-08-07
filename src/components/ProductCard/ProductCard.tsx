import { Link } from 'react-router-dom'

export type ProductCardProps = {
  category: string
  name: string
  slug: string
  price: string
  image: string
  rating: string
  featured?: boolean
  onAddToCart?: () => void
  onAddToWishlist?: () => void
  isWishlisted?: boolean
}

function Stars() {
  return (
    <div className="card-stars" aria-hidden="true">
      <span className="star full">★</span>
      <span className="star full">★</span>
      <span className="star full">★</span>
      <span className="star full">★</span>
      <span className="star empty">★</span>
    </div>
  )
}

export default function ProductCard({
  category,
  name,
  slug,
  price,
  image,
  rating,
  featured = false,
  onAddToCart,
  onAddToWishlist,
  isWishlisted = false,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <button
        className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
        type="button"
        aria-label={isWishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
        onClick={onAddToWishlist}
      >
        {isWishlisted ? '♥' : '♡'}
      </button>

      <Link className="product-image-wrap" to={`/product/${slug}`}>
        <img src={image} alt={name} className="product-img" />
      </Link>

      <div className="product-content">
        <span className="product-category">{category}</span>
        <Link className="product-title-link" to={`/product/${slug}`}>
          <h4>{name}</h4>
        </Link>
        <p>{price}</p>
        <div className="product-meta">
          <Stars />
          <span className="rating-count">({rating})</span>
        </div>
        <div className="product-actions">
          <button
            className="add-cart-btn"
            type="button"
            onClick={onAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
