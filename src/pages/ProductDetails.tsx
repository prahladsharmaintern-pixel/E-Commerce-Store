import { useParams } from 'react-router-dom'
import Loader from '../components/Loader/Loader'

type Product = {
  category: string
  name: string
  slug: string
  price: string
  rating: string
  image: string
}

type ProductDetailsProps = {
  products: Product[]
  onAddToWishlist?: (product: Product) => void
  isWishlisted?: (slug: string | undefined) => boolean
  isLoading?: boolean
}

function StarRow() {
  return (
    <div className="details-stars" aria-hidden="true">
      <span>★</span>
      <span>★</span>
      <span>★</span>
      <span>★</span>
      <span>☆</span>
    </div>
  )
}

function FeatureItem({
  title,
  text,
  icon,
}: {
  title: string
  text: string
  icon: string
}) {
  return (
    <div className="details-feature">
      <div className="details-feature-icon" aria-hidden="true">
        {icon}
      </div>
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
    </div>
  )
}

export default function ProductDetails({ products, onAddToWishlist, isWishlisted, isLoading }: ProductDetailsProps) {
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug)

  if (isLoading) {
    return <Loader message="Loading product…" detail="Please wait while we load the product details." />
  }

  if (!product) {
    return <div className="product-details-section">Product not found.</div>
  }

  const thumbnails = [
    { src: product.image, alt: product.name },
  ]

  return (
    <section className="product-details-section" aria-labelledby="product-title">
      <div className="product-details-breadcrumb">Home / Products / {product.name}</div>

      <div className="product-details-grid">
        <div className="details-thumbs" aria-hidden="true">
          {thumbnails.map((thumb, index) => (
            <button
              key={index}
              className={`details-thumb ${index === 0 ? 'active' : ''}`}
              type="button"
            >
              <img src={thumb.src} alt={thumb.alt} />
            </button>
          ))}
        </div>

        <div className="details-gallery">
          <img className="details-main-img" src={product.image} alt={product.name} />
        </div>

        <div className="details-copy">
          <h2 id="product-title">{product.name}</h2>

          <div className="details-rating-line">
            <StarRow />
            <span className="details-rating-value">4.5</span>
            <span className="details-rating-count">(128 reviews)</span>
          </div>

          <div className="details-price-row">
            <span className="details-price">{product.price}</span>
            <span className="details-compare">$89.99</span>
            <span className="details-off">33% OFF</span>
          </div>

          <p className="details-description">
            High quality {product.name} with premium materials and excellent performance.
          </p>

          <div className="details-options">
            <div>
              <span className="details-label">Category:</span>{' '}
              <span className="details-color-name">{product.category}</span>
            </div>

            <div>
              <span className="details-label">Quantity:</span>
              <div className="quantity-control" aria-label="Quantity selector">
                <button type="button">−</button>
                <span>1</span>
                <button type="button">+</button>
              </div>
            </div>
          </div>

          <div className="details-actions">
            <button className="details-add-btn" type="button">
              Add to Cart
            </button>
            <button
              className="details-wishlist-btn"
              type="button"
              onClick={() => product && onAddToWishlist?.(product)}
            >
              <span aria-hidden="true">
                {isWishlisted?.(product?.slug) ? '♥' : '♡'}
              </span>
              {isWishlisted?.(product?.slug) ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>

      <div className="details-benefits">
        <FeatureItem title="Free Shipping" text="On orders over $50" icon="🚚" />
        <FeatureItem title="30-Day Returns" text="Hassle free returns" icon="↻" />
        <FeatureItem title="Secure Payment" text="100% protected" icon="🛡" />
      </div>
    </section>
  )
}
