import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar/Navbar';
import ProductDetails from './pages/ProductDetails';
import Products from './pages/Products';
import ShoppingCart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Deals from './pages/Deals';
import { fetchProducts } from './services/api';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useDebounce } from './hooks/useDebounce';
import './App.css';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const [cartItems, setCartItems] = useLocalStorage('shophub_cart_items', []);
  const [wishlistItems, setWishlistItems] = useLocalStorage('shophub_wishlist_items', []);

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();

  const loadProducts = () => {
    setIsLoading(true);
    setErrorMessage('');

    fetchProducts()
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        setErrorMessage(error?.message || 'Unable to fetch products from DummyJSON API. Please check connection.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  const handleToggleCategory = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  const handleAddToCart = (product, quantity = 1) => {
    setCartItems((current) => {
      const productId = product.id || product.slug;
      const existingIndex = current.findIndex((item) => (item.id || item.slug) === productId);

      if (existingIndex > -1) {
        const updated = [...current];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...current, { ...product, quantity }];
    });
  };

  const handleAddToWishlist = (product) => {
    setWishlistItems((current) => {
      const productId = product.id || product.slug;
      const exists = current.some((item) => (item.id || item.slug) === productId);
      if (exists) {
        return current.filter((item) => (item.id || item.slug) !== productId);
      }
      return [...current, product];
    });
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlistItems((current) => current.filter((item) => (item.id || item.slug) !== id));
  };

  const handleMoveToCart = (product) => {
    handleAddToCart(product, 1);
    handleRemoveFromWishlist(product.id || product.slug);
  };

  const handleMoveAllWishlistToCart = () => {
    wishlistItems.forEach((item) => {
      handleAddToCart(item, 1);
    });
    setWishlistItems([]);
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((current) => current.filter((item) => (item.id || item.slug) !== id));
  };

  const handleUpdateCartQuantity = (id, delta) => {
    setCartItems((current) =>
      current
        .map((item) => {
          if ((item.id || item.slug) === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleClearWishlist = () => {
    setWishlistItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        cartCount={cartCount}
        wishlistCount={wishlistItems.length}
        products={products}
      />

      <main className="main-content-area">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={products}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                wishlistItems={wishlistItems}
                cartItems={cartItems}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                isLoading={isLoading}
                errorMessage={errorMessage}
                onRetry={loadProducts}
                onSelectCategory={handleToggleCategory}
              />
            }
          />
          <Route
            path="/products"
            element={
              <Products
                products={products}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                wishlistItems={wishlistItems}
                cartItems={cartItems}
                onUpdateCartQuantity={handleUpdateCartQuantity}
                isLoading={isLoading}
                errorMessage={errorMessage}
                onRetry={loadProducts}
                searchTerm={debouncedSearchTerm}
              />
            }
          />
          <Route
            path="/product/:slug"
            element={
              <ProductDetails
                products={products}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                isWishlisted={(prod) =>
                  wishlistItems.some((item) => (item.id || item.slug) === (prod.id || prod.slug))
                }
                isLoading={isLoading}
              />
            }
          />
          <Route
            path="/wishlist"
            element={
              <Wishlist
                wishlistItems={wishlistItems}
                onRemoveFromWishlist={handleRemoveFromWishlist}
                onMoveToCart={handleMoveToCart}
                onMoveAllToCart={handleMoveAllWishlistToCart}
                onClearWishlist={handleClearWishlist}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <ShoppingCart
                cartItems={cartItems}
                onRemoveFromCart={handleRemoveFromCart}
                onUpdateQuantity={handleUpdateCartQuantity}
                onClearCart={handleClearCart}
              />
            }
          />
          <Route path="/deals" element={<Deals />} />
          <Route path="/categories" element={<Categories onSelectCategory={handleToggleCategory} />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-col">
            <h3>ShopHub</h3>
            <p>Your premier destination for high-quality electronics, fashion, home essentials & beauty products.</p>
            <p className="footer-copy">© 2026 ShopHub Inc. Powered by DummyJSON API.</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/cart">Cart</Link></li>
              <li><Link to="/wishlist">Wishlist</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><Link to="/products?category=Electronics">Electronics</Link></li>
              <li><Link to="/products?category=Clothing">Clothing</Link></li>
              <li><Link to="/products?category=Shoes">Shoes</Link></li>
              <li><Link to="/products?category=Accessories">Accessories</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Customer Care</h4>
            <p>Email: support@shophub.com</p>
            <p>Toll Free: 1-800-SHOP-HUB</p>
            <p>24/7 Live Chat Support</p>
          </div>
        </div>
      </footer>
      <Analytics />
    </>
  );
}
