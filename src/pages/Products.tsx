import Loader from '../components/Loader/Loader'
import ProductCard, { type ProductCardProps } from '../components/ProductCard/ProductCard'

type ProductsPageProduct = Omit<ProductCardProps, 'onAddToCart' | 'onAddToWishlist' | 'isWishlisted'>

type ProductsPageProps = {
  products: ProductsPageProduct[]
  onAddToCart: (product: ProductsPageProduct) => void
  onAddToWishlist: (product: ProductsPageProduct) => void
  wishlistItems: Array<{ slug: string }>
  selectedCategories: string[]
  onToggleCategory: (category: string) => void
  isLoading: boolean
  errorMessage: string
  onRetry: () => void
}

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

export default function Products({
  products,
  onAddToCart,
  onAddToWishlist,
  wishlistItems,
  selectedCategories,
  onToggleCategory,
  isLoading,
  errorMessage,
  onRetry,
}: ProductsPageProps) {
  const filterCategories = [
    'Electronics',
    'Clothing',
    'Shoes',
    'Accessories',
    'Home & Living',
  ]

  if (isLoading) {
    return <Loader message="Loading products" detail="Please wait while we fetch your items." />
  }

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
    <section className="products-section page-shell">
      <div className="products-breadcrumb">Home / Products</div>

      <div className="products-topbar">
        <div>
          <h2>All Products</h2>
          <p>Showing 1-12 of {products.length} products</p>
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
          {products.length > 0 ? (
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
  )
}

