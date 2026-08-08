import { Routes, Route, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import ProductCard from './components/ProductCard/ProductCard'
import ProductDetails from './pages/ProductDetails'
import Products from './pages/Products'
import ShoppingCart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Loader from './components/Loader/Loader'
import { fetchProducts } from './services/api'
import './App.css'
import heroImg from './assets/heroImage.png'
import electronicsImg from './assets/Electronics.png'
import clothingImg from './assets/clothing.png'
import accessoriesImg from './assets/Accessories.png'
import homeLivingImg from './assets/Home & Living.png'
import beautyImg from './assets/Beauty.png'
import shoesImg from './assets/shoes.png'
import headphoneImg from './assets/product/wireless headphone.webp'
import watchImg from './assets/product/smart Watch.webp'

const categories = [
  { name: 'Electronics', image: electronicsImg },
  { name: 'Clothing', image: clothingImg },
  { name: 'Shoes', image: shoesImg },
  { name: 'Accessories', image: accessoriesImg },
  { name: 'Home & Living', image: homeLivingImg },
  { name: 'Beauty', image: beautyImg },
]

const ratings = ['5 up', '4 up', '3 up', '2 up']

function ProductRating() {
  return (
    <div className="rating-row" aria-hidden="true">
      <span className="star full">★</span>
      <span className="star full">★</span>
      <span className="star full">★</span>
      <span className="star full">★</span>
      <span className="star empty">★</span>
    </div>
  )
}

function Home({
  products,
  onAddToCart,
  onAddToWishlist,
  wishlistItems,
  selectedCategories,
  onToggleCategory,
  isLoading,
  errorMessage,
  onRetry,
}) {
  const filterCategories = [
    'Electronics',
    'Clothing',
    'Shoes',
    'Accessories',
    'Home & Living',
  ]

  if (errorMessage) {
    return (
      <div className="page-loader">
        <div className="status-card error">
          <div className="status-icon" aria-hidden="true">⚠️</div>
          <h2>Unable to load products</h2>
          <p>{errorMessage}</p>
          <button className="status-button" type="button" onClick={onRetry}>
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="hero-kicker">NEW ARRIVALS</p>
          <h1>Discover Amazing Products</h1>
          <p className="hero-text">
            Find the best products at unbeatable prices. Quality you can trust,
            style you&apos;ll love.
          </p>

          <div className="hero-actions">
            <a className="hero-btn" href="#products">
              Shop Now
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-orb visual-orb-one" />
          <div className="visual-orb visual-orb-two" />
          <div className="visual-card visual-card-back" />
          <div className="visual-card visual-card-front">
            <img src={heroImg} alt="" />
          </div>
        </div>
      </section>

      <section className="categories-section" id="categories">
        <div className="categories-header">
          <h2>Shop by Category</h2>
          <a href="#categories">View all</a>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.name}>
              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>
              <h3>{category.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="products-breadcrumb">Home / Products</div>

        <div className="products-topbar">
          <div>
            <h2>All Products</h2>
            <p>Showing {products.length} products</p>
          </div>

          <div className="products-toolbar">
            <button className="toolbar-select" type="button">
              Sort by: Newest <span aria-hidden="true">▾</span>
            </button>
            <button className="toolbar-filter" type="button">
              <span aria-hidden="true">☰</span> Filter
            </button>
          </div>
        </div>

        <div className="products-layout">
          <aside className="filters-panel" aria-label="Product filters">
            <h3>Filters</h3>

            <div className="filter-group">
              <h4>Categories</h4>
              {filterCategories.map((category) => (
                <label className="check-row" key={category}>
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => onToggleCategory(category)}
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>

            <div className="filter-group">
              <h4>Price Range</h4>
              <div className="range-track">
                <span className="range-fill" />
              </div>
              <div className="range-labels">
                <span>$0</span>
                <span>$500</span>
              </div>
            </div>

            <div className="filter-group">
              <h4>Rating</h4>
              {ratings.map((label) => (
                <div className="rating-filter" key={label}>
                  <ProductRating />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </aside>

          <div className="products-grid-panel">
            {isLoading ? (
              <Loader message="Loading products" detail="Please wait while we fetch your items." />
            ) : products.length > 0 ? (
              products.map((product) => (
                <ProductCard
                  key={product.name}
                  {...product}
                  onAddToCart={() => onAddToCart(product)}
                  onAddToWishlist={() => onAddToWishlist(product)}
                  isWishlisted={wishlistItems.some((item) => item.slug === product.slug)}
                />
              ))
            ) : (
              <div className="empty-results">No products found.</div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [cartItems, setCartItems] = useState([])
  const [wishlistItems, setWishlistItems] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  const loadProducts = () => {
    setIsLoading(true)
    setErrorMessage('')

    fetchProducts()
      .then((data) => {
        setProducts(data)
      })
      .catch((error) => {
        setErrorMessage(error?.message || 'Unable to load products. Please try again.')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return products.filter((product) => {
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category)
      return matchesSearch && matchesCategory
    })
  }, [products, searchTerm, selectedCategories])

  const handleSearchChange = (value) => {
    setSearchTerm(value)
  }

  const retryFetchProducts = () => {
    loadProducts()
  }

  const handleToggleCategory = (category) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    )
  }

  const handleAddToCart = (product) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.name === product.name)
      if (existing) {
        return current.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...current, { ...product, quantity: 1 }]
    })
  }

  const handleAddToWishlist = (product) => {
    setWishlistItems((current) => {
      if (current.some((item) => item.slug === product.slug)) {
        return current.filter((item) => item.slug !== product.slug)
      }
      return [...current, product]
    })
  }

  const handleRemoveFromWishlist = (slug) => {
    setWishlistItems((current) => current.filter((item) => item.slug !== slug))
  }

  const handleMoveWishlistToCart = (items) => {
    setCartItems((current) => {
      const nextCart = [...current]

      items.forEach((item) => {
        const existing = nextCart.find((cartItem) => cartItem.slug === item.slug)
        if (existing) {
          existing.quantity += 1
        } else {
          nextCart.push({ ...item, quantity: 1 })
        }
      })

      return nextCart
    })
    setWishlistItems([])
  }

  const handleRemoveFromCart = (name) => {
    setCartItems((current) => current.filter((item) => item.name !== name))
  }

  const handleUpdateQuantity = (name, delta) => {
    setCartItems((current) =>
      current
        .map((item) =>
          item.name === name
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        cartCount={cartCount}
        wishlistCount={wishlistItems.length}
      />
      <main className="page-shell">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                products={filteredProducts}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                wishlistItems={wishlistItems}
                selectedCategories={selectedCategories}
                onToggleCategory={handleToggleCategory}
                isLoading={isLoading}
                errorMessage={errorMessage}
                onRetry={retryFetchProducts}
              />
            }
          />
          <Route
            path="/products"
            element={
              <Products
                products={filteredProducts}
                onAddToCart={handleAddToCart}
                onAddToWishlist={handleAddToWishlist}
                wishlistItems={wishlistItems}
                selectedCategories={selectedCategories}
                onToggleCategory={handleToggleCategory}
                isLoading={isLoading}
                errorMessage={errorMessage}
                onRetry={retryFetchProducts}
              />
            }
          />
          <Route
            path="/product/:slug"
            element={
              <ProductDetails
                products={products}
                onAddToWishlist={handleAddToWishlist}
                isWishlisted={(slug) => wishlistItems.some((item) => item.slug === slug)}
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
                onMoveAllToCart={handleMoveWishlistToCart}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <ShoppingCart
                cartItems={cartItems}
                onRemoveFromCart={handleRemoveFromCart}
                onUpdateQuantity={handleUpdateQuantity}
              />
            }
          />
        </Routes>
      </main>
    </>
  )
}

export default App
