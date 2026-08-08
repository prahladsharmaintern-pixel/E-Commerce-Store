import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard/ProductCard';
import ProductSkeletonGrid from '../components/ProductCard/ProductSkeleton';
import { Product } from '../types/product';
import heroImg from '../assets/heroImage.png';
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
  isLoading,
  errorMessage,
  onRetry,
  onSelectCategory,
}: HomeProps) {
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
          <p className="hero-kicker">SPRING & SUMMER SALE • UP TO 50% OFF</p>
          <h1>Discover Premium Products Everyday</h1>
          <p className="hero-text">
            Explore hundreds of top-rated items powered by live DummyJSON catalog. Fast shipping, guaranteed quality, and hassle-free returns.
          </p>

          <div className="hero-actions">
            <Link className="hero-btn" to="/products">
              Shop All Products
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-orb visual-orb-one" />
          <div className="visual-orb visual-orb-two" />
          <div className="visual-card visual-card-back" />
          <div className="visual-card visual-card-front">
            <img src={heroImg} alt="Hero promotion showcase" />
          </div>
        </div>
      </section>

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
            displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={() => onAddToCart(product)}
                onAddToWishlist={() => onAddToWishlist(product)}
                isWishlisted={wishlistItems.some((item) => item.id === product.id || item.slug === product.slug)}
              />
            ))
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
