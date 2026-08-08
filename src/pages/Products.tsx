import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard/ProductCard';
import ProductSkeletonGrid from '../components/ProductCard/ProductSkeleton';
import { Product } from '../types/product';

type ProductsPageProps = {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistItems: Product[];
  cartItems: any[];
  onUpdateCartQuantity: (id: string | number, delta: number) => void;
  isLoading: boolean;
  errorMessage: string;
  onRetry: () => void;
  searchTerm: string;
};

const filterCategories = [
  'Electronics',
  'Clothing',
  'Shoes',
  'Accessories',
  'Home & Living',
  'Beauty',
];

export default function Products({
  products,
  onAddToCart,
  onAddToWishlist,
  wishlistItems,
  cartItems,
  onUpdateCartQuantity,
  isLoading,
  errorMessage,
  onRetry,
  searchTerm,
}: ProductsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL search params
  const categoryParam = searchParams.get('category') || '';
  const sortParam = searchParams.get('sort') || 'featured';
  const minPriceParam = parseFloat(searchParams.get('minPrice') || '0');
  const maxPriceParam = parseFloat(searchParams.get('maxPrice') || '1000');

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    categoryParam ? categoryParam.split(',') : []
  );
  const [sortOption, setSortOption] = useState<string>(sortParam);
  const [maxPrice, setMaxPrice] = useState<number>(maxPriceParam);
  const [minRating, setMinRating] = useState<number>(0);
  const [visibleCount, setVisibleCount] = useState<number>(12);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);

  // Sync state with URL search params when they change externally
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat !== null) {
      setSelectedCategories(cat ? cat.split(',') : []);
    }
  }, [searchParams]);

  // Update URL search params
  const updateUrlParams = (newParams: Record<string, string | null>) => {
    const current = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, val]) => {
      if (val === null || val === '') {
        current.delete(key);
      } else {
        current.set(key, val);
      }
    });
    setSearchParams(current, { replace: true });
  };

  const handleToggleCategory = (category: string) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];

    setSelectedCategories(updated);
    updateUrlParams({ category: updated.length > 0 ? updated.join(',') : null });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSort = e.target.value;
    setSortOption(newSort);
    updateUrlParams({ sort: newSort });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setMaxPrice(val);
    updateUrlParams({ maxPrice: val.toString() });
  };

  const handleResetFilters = () => {
    setSelectedCategories([]);
    setSortOption('featured');
    setMaxPrice(1000);
    setMinRating(0);
    setSearchParams({}, { replace: true });
  };

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return products.filter((p) => {
      // Search check
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query);

      // Category check
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(p.category);

      // Price check
      const matchesPrice = p.numericPrice <= maxPrice;

      // Rating check
      const matchesRating = p.numericRating >= minRating;

      return matchesSearch && matchesCategory && matchesPrice && matchesRating;
    });
  }, [products, searchTerm, selectedCategories, maxPrice, minRating]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    switch (sortOption) {
      case 'price-low':
        return list.sort((a, b) => a.numericPrice - b.numericPrice);
      case 'price-high':
        return list.sort((a, b) => b.numericPrice - a.numericPrice);
      case 'rating':
        return list.sort((a, b) => b.numericRating - a.numericRating);
      case 'name-asc':
        return list.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list; // featured / default
    }
  }, [filteredProducts, sortOption]);

  const paginatedProducts = sortedProducts.slice(0, visibleCount);

  if (errorMessage) {
    return (
      <div className="page-loader">
        <div className="status-card error">
          <div className="status-icon" aria-hidden="true">⚠️</div>
          <h2>Unable to load products</h2>
          <p>{errorMessage}</p>
          <button className="status-button" type="button" onClick={onRetry}>
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="products-section page-shell">
      <div className="products-breadcrumb">
        <span className="crumb-muted">Home</span> / <span className="crumb-active">Products</span>
      </div>

      <div className="products-topbar">
        <div>
          <h2>All Catalog Products</h2>
          <p className="topbar-subtitle">
            Showing {paginatedProducts.length} of {sortedProducts.length} items
            {searchTerm ? ` for "${searchTerm}"` : ''}
          </p>
        </div>

        <div className="products-toolbar">
          <label className="toolbar-sort-label">
            Sort by:
            <select
              className="toolbar-select"
              value={sortOption}
              onChange={handleSortChange}
              aria-label="Sort products"
            >
              <option value="featured">Featured / Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </label>

          <button
            className="toolbar-filter-btn"
            type="button"
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
          >
            ⚙️ Filters {selectedCategories.length > 0 ? `(${selectedCategories.length})` : ''}
          </button>
        </div>
      </div>

      <div className="products-layout">
        <aside className={`filters-panel ${mobileFilterOpen ? 'mobile-visible' : ''}`} aria-label="Product filters">
          <div className="filters-header-row">
            <h3>Filter Products</h3>
            {(selectedCategories.length > 0 || maxPrice < 1000 || minRating > 0) && (
              <button type="button" className="reset-filter-btn" onClick={handleResetFilters}>
                ↺ Reset
              </button>
            )}
          </div>

          <div className="filter-group">
            <h4>Categories</h4>
            {filterCategories.map((category) => (
              <label className="check-row" key={category}>
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleToggleCategory(category)}
                />
                <span>{category}</span>
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Max Price: ${maxPrice}</h4>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={maxPrice}
              onChange={handlePriceChange}
              className="price-slider"
            />
            <div className="range-labels">
              <span>$10</span>
              <span>$1000</span>
            </div>
          </div>

          <div className="filter-group">
            <h4>Minimum Rating</h4>
            <div className="rating-selector">
              {[4, 3, 2, 1].map((stars) => (
                <button
                  key={stars}
                  type="button"
                  className={`rating-pill ${minRating === stars ? 'active' : ''}`}
                  onClick={() => setMinRating(minRating === stars ? 0 : stars)}
                >
                  ★ {stars}+ Up
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="products-grid-panel">
          {isLoading ? (
            <ProductSkeletonGrid count={12} />
          ) : sortedProducts.length > 0 ? (
            <>
              <div className="products-cards-grid">
                {paginatedProducts.map((product) => {
                  const cartQuantity = cartItems.find(
                    (item) => (item.id || item.slug) === (product.id || product.slug)
                  )?.quantity || 0;
                  return (
                    <ProductCard
                      key={product.id}
                      {...product}
                      onAddToCart={() => onAddToCart(product)}
                      onAddToWishlist={() => onAddToWishlist(product)}
                      isWishlisted={wishlistItems.some(
                        (item) => item.id === product.id || item.slug === product.slug
                      )}
                      cartQuantity={cartQuantity}
                      onUpdateQuantity={(delta) => onUpdateCartQuantity(product.id || product.slug, delta)}
                    />
                  );
                })}
              </div>

              {visibleCount < sortedProducts.length && (
                <div className="load-more-container">
                  <button
                    type="button"
                    className="load-more-btn"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                  >
                    Load More Products ({sortedProducts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="empty-results-box">
              <div className="empty-icon">🔍</div>
              <h3>No matching products found</h3>
              <p>Try adjusting your search criteria or resetting filters.</p>
              <button type="button" className="status-button" onClick={handleResetFilters}>
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
