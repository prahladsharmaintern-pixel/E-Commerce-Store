function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 7a6 6 0 0 1 12 0v1h1.5A2.5 2.5 0 0 1 22 10.5v8A3.5 3.5 0 0 1 18.5 22h-13A3.5 3.5 0 0 1 2 18.5v-8A2.5 2.5 0 0 1 4.5 8H6V7Zm2 1h8V7a4 4 0 0 0-8 0v1Zm-3.5 2A.5.5 0 0 0 4 10.5v8A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-8a.5.5 0 0 0-.5-.5h-16Z" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13Zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm6.85 9.44 4.31 4.31-1.41 1.41-4.31-4.31 1.41-1.41Z" />
    </svg>
  )
}

import { Link, useNavigate } from 'react-router-dom'

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" />
    </svg>
  )
}

type NavbarProps = {
  searchTerm: string
  onSearchChange: (value: string) => void
  cartCount: number
  wishlistCount: number
}

export default function Navbar({ searchTerm, onSearchChange, cartCount, wishlistCount }: NavbarProps) {
  const navigate = useNavigate()

  return (
    <header className="site-header">
      <div className="site-nav">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            <BagIcon />
          </span>
          <span>ShopHub</span>
        </Link>

        <label className="nav-search" aria-label="Search products">
          <input
            type="search"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <span className="search-icon">
            <SearchIcon />
          </span>
        </label>

        <nav className="nav-links" aria-label="Primary">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/wishlist">Wishlist</Link>
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            type="button"
            aria-label="Wishlist"
            onClick={() => navigate('/wishlist')}
          >
            <HeartIcon />
            {wishlistCount > 0 && (
              <span className="cart-badge">{wishlistCount}</span>
            )}
          </button>
          <button
            className="icon-btn cart-btn"
            type="button"
            aria-label="Cart"
            onClick={() => navigate('/cart')}
          >
            <BagIcon />
            <span className="cart-badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
