import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types/product';
import { fetchProductBySlug } from '../services/api';
import Loader from '../components/Loader/Loader';

type ProductDetailsProps = {
  products: Product[];
  onAddToCart: (product: Product, quantity: number) => void;
  onAddToWishlist: (product: Product) => void;
  isWishlisted: (product: Product) => boolean;
  isLoading: boolean;
};

function Stars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.4;

  return (
    <div className="details-stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`star ${i < fullStars ? 'full' : i === fullStars && hasHalf ? 'half' : 'empty'}`}>
          ★
        </span>
      ))}
    </div>
  );
}

function FeatureItem({ title, text, icon }: { title: string; text: string; icon: string }) {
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
  );
}

export default function ProductDetails({
  products,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
  isLoading,
}: ProductDetailsProps) {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [fetchingProduct, setFetchingProduct] = useState<boolean>(true);

  useEffect(() => {
    if (!slug) return;
    setFetchingProduct(true);

    fetchProductBySlug(slug, products).then((res) => {
      setProduct(res);
      if (res && res.images && res.images.length > 0) {
        setSelectedImage(res.images[0]);
      } else if (res) {
        setSelectedImage(res.image);
      }
      setFetchingProduct(false);
    });
  }, [slug, products]);

  if (isLoading || fetchingProduct) {
    return <Loader message="Loading Product Details..." detail="Fetching product specifications from DummyJSON API." />;
  }

  if (!product) {
    return (
      <div className="page-shell empty-results-box">
        <div className="empty-icon">⚠️</div>
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist or has been removed.</p>
        <Link to="/products" className="status-button">
          Back to Products Catalog
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product);
  const gallery = product.images && product.images.length > 0 ? product.images : [product.image];

  return (
    <section className="product-details-section page-shell" aria-labelledby="product-title">
      <div className="product-details-breadcrumb">
        <Link to="/">Home</Link> / <Link to="/products">Products</Link> /{' '}
        <span className="crumb-active">{product.name}</span>
      </div>

      <div className="product-details-grid">
        <div className="details-thumbs" aria-label="Product image thumbnails">
          {gallery.map((imgSrc, index) => (
            <button
              key={index}
              className={`details-thumb ${selectedImage === imgSrc ? 'active' : ''}`}
              type="button"
              onClick={() => setSelectedImage(imgSrc)}
            >
              <img src={imgSrc} alt={`${product.name} thumbnail ${index + 1}`} />
            </button>
          ))}
        </div>

        <div className="details-gallery">
          <img className="details-main-img" src={selectedImage || product.image} alt={product.name} />
          {product.discountPercentage && product.discountPercentage > 0 ? (
            <span className="details-badge-discount">{product.discountPercentage}% OFF</span>
          ) : null}
        </div>

        <div className="details-copy">
          <span className="details-brand-tag">{product.brand || 'ShopHub Exclusive'}</span>
          <h1 id="product-title">{product.name}</h1>

          <div className="details-rating-line">
            <Stars rating={product.numericRating} />
            <span className="details-rating-value">{product.rating}</span>
            <span className="details-rating-count">(Verified Customer Reviews)</span>
          </div>

          <div className="details-price-row">
            <span className="details-price">{product.price}</span>
            {product.originalPrice && <span className="details-compare">{product.originalPrice}</span>}
            <span className="stock-tag in-stock">✓ In Stock ({product.stock} units)</span>
          </div>

          <p className="details-description">{product.description}</p>

          <div className="details-options">
            <div>
              <span className="details-label">Category:</span>{' '}
              <span className="details-color-name">{product.category}</span>
            </div>

            <div>
              <span className="details-label">Quantity:</span>
              <div className="quantity-control" aria-label="Quantity selector">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="details-actions">
            <button
              className="details-add-btn"
              type="button"
              onClick={() => onAddToCart(product, quantity)}
            >
              🛒 Add {quantity} to Cart (${(product.numericPrice * quantity).toFixed(2)})
            </button>
            <button
              className={`details-wishlist-btn ${wishlisted ? 'active' : ''}`}
              type="button"
              onClick={() => onAddToWishlist(product)}
            >
              <span aria-hidden="true">{wishlisted ? '♥' : '♡'}</span>
              {wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>

      <div className="details-benefits">
        <FeatureItem title="Free Global Shipping" text="On all orders over $50" icon="🚚" />
        <FeatureItem title="30-Day Money Back" text="Hassle free returns & exchanges" icon="↻" />
        <FeatureItem title="256-Bit SSL Protection" text="100% secure payment processing" icon="🛡️" />
      </div>
    </section>
  );
}
