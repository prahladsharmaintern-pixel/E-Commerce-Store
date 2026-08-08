import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" width="22" height="22" aria-hidden="true">
      <rect x="4" y="9" width="16" height="12" rx="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

type NavbarProps = {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  wishlistCount: number;
};

export default function Navbar({ searchTerm, onSearchChange, cartCount, wishlistCount }: NavbarProps) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setAccountDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
      }
      return next;
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let url = '/products';
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set('search', searchTerm.trim());
    if (selectedCategory) params.set('category', selectedCategory);
    if (params.toString()) url += `?${params.toString()}`;
    navigate(url);
  };

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    let url = '/products';
    if (cat) url += `?category=${encodeURIComponent(cat)}`;
    navigate(url);
  };

  return (
    <header className="site-header">
      <div className="site-nav">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            <BagIcon />
          </span>
          <span className="brand-text">
            Shop<span className="highlight">Hub</span>
          </span>
        </Link>

        <form className="nav-search-bar" onSubmit={handleSearchSubmit} role="search">
          <select
            className="search-category-select"
            value={selectedCategory}
            onChange={(e) => handleCategorySelect(e.target.value)}
            aria-label="Filter category"
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Shoes">Shoes</option>
            <option value="Accessories">Accessories</option>
            <option value="Home & Living">Home & Living</option>
            <option value="Beauty">Beauty</option>
          </select>

          <input
            type="search"
            className="search-input-field"
            placeholder="Search for products, brands and more..."
            value={searchTerm}
            onChange={(event) => {
              onSearchChange(event.target.value);
              if (window.location.pathname !== '/products' && event.target.value.trim().length > 0) {
                navigate('/products');
              }
            }}
          />

          <button type="submit" className="search-circle-btn" aria-label="Submit search">
            <SearchIcon />
          </button>
        </form>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`} aria-label="Primary">
          <NavLink to="/" onClick={() => setMobileMenuOpen(false)} end>
            Home
          </NavLink>
          <NavLink to="/products" onClick={() => setMobileMenuOpen(false)}>
            Products
          </NavLink>
          <NavLink to="/categories" onClick={() => setMobileMenuOpen(false)}>
            Categories
          </NavLink>
          <NavLink to="/deals" onClick={() => setMobileMenuOpen(false)}>
            Deals
          </NavLink>
        </nav>

        <div className="nav-divider" aria-hidden="true" />

        <div className="nav-actions">
          <button
            className="nav-action-item"
            type="button"
            onClick={() => navigate('/wishlist')}
            title="View Wishlist"
          >
            <div className="icon-wrapper">
              <HeartIcon />
              {wishlistCount > 0 && <span className="action-badge">{wishlistCount}</span>}
            </div>
            <span className="action-label">Wishlist</span>
          </button>

          <button
            className="nav-action-item"
            type="button"
            onClick={() => navigate('/cart')}
            title="View Cart"
          >
            <div className="icon-wrapper">
              <BagIcon />
              {cartCount > 0 && <span className="action-badge">{cartCount}</span>}
            </div>
            <span className="action-label">Cart</span>
          </button>

          {/* Account Dropdown Wrapper */}
          <div className="account-dropdown-wrapper" ref={dropdownRef}>
            <button
              className={`nav-action-item ${accountDropdownOpen ? 'active' : ''}`}
              type="button"
              onClick={() => setAccountDropdownOpen((prev) => !prev)}
              title="Account Options"
              aria-expanded={accountDropdownOpen}
            >
              <div className="icon-wrapper">
                <UserIcon />
              </div>
              <span className="action-label">Account ▾</span>
            </button>

            {accountDropdownOpen && (
              <div className="account-menu-card" role="menu">
                {isLoggedIn ? (
                  <>
                    <div className="account-user-info">
                      <div className="account-avatar">AM</div>
                      <div className="account-user-details">
                        <strong>Alex Morgan</strong>
                        <span>alex.morgan@shophub.com</span>
                        <span className="vip-badge">✨ VIP Member</span>
                      </div>
                    </div>

                    <div className="dropdown-divider" />

                    <button
                      className="dropdown-menu-item"
                      type="button"
                      onClick={() => {
                        setAccountDropdownOpen(false);
                        navigate('/cart');
                      }}
                    >
                      📦 My Orders & Tracking
                    </button>

                    <button
                      className="dropdown-menu-item"
                      type="button"
                      onClick={() => {
                        setAccountDropdownOpen(false);
                        navigate('/wishlist');
                      }}
                    >
                      ❤️ Saved Wishlist ({wishlistCount})
                    </button>

                    <button
                      className="dropdown-menu-item"
                      type="button"
                      onClick={toggleDarkMode}
                    >
                      {isDarkMode ? '☀️ Switch to Light Mode' : '🌙 Switch to Dark Mode'}
                    </button>

                    <div className="dropdown-divider" />

                    <button
                      className="dropdown-menu-item logout"
                      type="button"
                      onClick={() => {
                        setIsLoggedIn(false);
                        setAccountDropdownOpen(false);
                      }}
                    >
                      🚪 Sign Out
                    </button>
                  </>
                ) : (
                  <div className="account-logged-out-box">
                    <p>Welcome to ShopHub!</p>
                    <button
                      className="dropdown-login-btn"
                      type="button"
                      onClick={() => {
                        setIsLoggedIn(true);
                        setAccountDropdownOpen(false);
                      }}
                    >
                      Sign In to Account
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            className="mobile-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
