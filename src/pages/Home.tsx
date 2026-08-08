import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard/ProductCard';
import ProductSkeletonGrid from '../components/ProductCard/ProductSkeleton';
import { Product } from '../types/product';
import heroImg from '../assets/deals_hero.png';
import electronicsImg from '../assets/Electronics.png';
import clothingImg from '../assets/clothing.png';
import accessoriesImg from '../assets/Accessories.png';
import homeLivingImg from '../assets/Home & Living.png';
import beautyImg from '../assets/Beauty.png';
import shoesImg from '../assets/shoes.png';

const categories = [
  { name: 'Electronics', image: electronicsImg },
  { name: 'Clothing', image: clothingImg },
  { name: 'Shoes', image: shoesImg },
  { name: 'Accessories', image: accessoriesImg },
  { name: 'Home & Living', image: homeLivingImg },
  { name: 'Beauty', image: beautyImg },
];

type HomeProps = {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistItems: Product[];
  cartItems: any[];
  onUpdateCartQuantity: (id: string | number, delta: number) => void;
  isLoading: boolean;
  errorMessage: string;
  onRetry: () => void;
  onSelectCategory: (category: string) => void;
};

export default function Home({
  products,
  onAddToCart,
  onAddToWishlist,
  wishlistItems,
  cartItems,
  onUpdateCartQuantity,
  isLoading,
  errorMessage,
  onRetry,
  onSelectCategory,
}: HomeProps) {
  const navigate = useNavigate();
  const featuredProducts = products.filter((p) => p.featured || p.numericRating >= 4.5).slice(0, 8);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 8);

  if (errorMessage) {
    return (
      <div className="page-loader">
        <div className="status-card error">
          <div className="status-icon" aria-hidden="true">⚠️</div>
          <h2>Unable to load products from DummyJSON API</h2>
          <p>{errorMessage}</p>
          <button className="status-button" type="button" onClick={onRetry}>
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page-container page-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <div className="hero-kicker-badge">
            <span className="badge-icon">🏷️</span>
            <span>SPRING & SUMMER SALE &nbsp;|&nbsp; UP TO 50% OFF</span>
          </div>
          <h1>
            Discover<br />
            <span className="purple-highlight-text">Premium</span><br />
            Products<br />
            Everyday
          </h1>
          <p className="hero-text">
            Explore hundreds of top-rated items powered by live DummyJSON catalog. Fast shipping, guaranteed quality, and hassle-free returns.
          </p>

          <div className="hero-actions-row">
            <Link className="hero-btn" to="/products">
              Shop All Products &nbsp;→
            </Link>
          </div>

          <div className="hero-customer-reviews">
            <div className="avatar-stack">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Customer" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Customer" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="Customer" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="Customer" />
            </div>
            <div className="review-meta">
              <div className="stars-row">★★★★★</div>
              <span><strong>4.8/5</strong> from 10K+ happy customers</span>
            </div>
          </div>
        </div>

        <div className="hero-visual-stage" aria-hidden="true">
          <div className="stage-image-container">
            <img src={heroImg} alt="Hero promotion showcase" />
          </div>

          {/* Floating Badges */}
          <div className="floating-card premium-quality" onClick={() => navigate('/products')} role="button" tabIndex={0}>
            <span className="card-badge-icon bg-purple-tint">💜</span>
            <div className="card-badge-meta">
              <strong>Premium Quality</strong>
              <span>Carefully selected top-rated products</span>
            </div>
          </div>

          <div className="floating-card fast-shipping" onClick={() => navigate('/deals')} role="button" tabIndex={0}>
            <span className="card-badge-icon bg-blue-tint">🚚</span>
            <div className="card-badge-meta">
              <strong>Fast Shipping</strong>
              <span>Quick delivery at your doorstep</span>
            </div>
          </div>

          <div className="floating-card easy-returns" onClick={() => navigate('/products')} role="button" tabIndex={0}>
            <span className="card-badge-icon bg-pink-tint">🔄</span>
            <div className="card-badge-meta">
              <strong>Easy Returns</strong>
              <span>Hassle-free returns within 30 days</span>
            </div>
          </div>

          <div className="floating-circle-discount" onClick={() => navigate('/deals')} role="button" tabIndex={0}>
            <span className="lbl">UP TO</span>
            <span className="pct">50%</span>
            <span className="sub">OFF</span>
          </div>
        </div>
      </section>

      {/* Trust Banner Section */}
      <div className="hero-trust-banner">
        <div className="trust-item">
          <span className="trust-icon-badge">★</span>
          <div>
            <strong>Top Rated Products</strong>
            <span>Handpicked & trusted</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon-badge">🛡️</span>
          <div>
            <strong>Secure Payments</strong>
            <span>100% safe & secure</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon-badge">🎧</span>
          <div>
            <strong>24/7 Support</strong>
            <span>We're here to help</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon-badge">🎁</span>
          <div>
            <strong>Exclusive Offers</strong>
            <span>Best deals, every day</span>
          </div>
        </div>
      </div>

      <section className="categories-section" id="categories">
        <div className="categories-header">
          <div>
            <h2>Shop by Category</h2>
            <p>Select a category to jump straight into matching products</p>
          </div>
          <Link to="/products" className="view-all-link">
            View all categories →
          </Link>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <Link
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={category.name}
              onClick={() => onSelectCategory(category.name)}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} loading="lazy" />
              </div>
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="products-section" id="featured">
        <div className="section-title-row">
          <div>
            <h2>Featured Collection</h2>
            <p>Hand-picked top rated products just for you</p>
          </div>
          <Link to="/products" className="link-action">
            Explore All ({products.length}) →
          </Link>
        </div>

        <div className="home-products-grid">
          {isLoading ? (
            <ProductSkeletonGrid count={8} />
          ) : displayProducts.length > 0 ? (
            displayProducts.map((product) => {
              const cartQuantity = cartItems.find(
                (item) => (item.id || item.slug) === (product.id || product.slug)
              )?.quantity || 0;
              return (
                <ProductCard
                  key={product.id}
                  {...product}
                  onAddToCart={() => onAddToCart(product)}
                  onAddToWishlist={() => onAddToWishlist(product)}
                  isWishlisted={wishlistItems.some((item) => item.id === product.id || item.slug === product.slug)}
                  cartQuantity={cartQuantity}
                  onUpdateQuantity={(delta) => onUpdateCartQuantity(product.id || product.slug, delta)}
                />
              );
            })
          ) : (
            <div className="empty-results">No featured products available.</div>
          )}
        </div>
      </section>

      <section className="features-banner">
        <div className="feature-box">
          <span className="feature-icon">🚀</span>
          <div>
            <h4>Express Global Delivery</h4>
            <p>Free standard shipping on all orders over $50</p>
          </div>
        </div>
        <div className="feature-box">
          <span className="feature-icon">🛡️</span>
          <div>
            <h4>100% Secure Checkout</h4>
            <p>Protected by 256-bit SSL encryption</p>
          </div>
        </div>
        <div className="feature-box">
          <span className="feature-icon">🔄</span>
          <div>
            <h4>30 Days Easy Return</h4>
            <p>Money-back guarantee with zero hassle</p>
          </div>
        </div>
      </section>
    </div>
  );
}
