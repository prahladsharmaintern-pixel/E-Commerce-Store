import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import localElectronicsImg from '../assets/Electronics.png';
import localClothingImg from '../assets/clothing.png';
import localShoesImg from '../assets/shoes.png';
import localAccessoriesImg from '../assets/Accessories.png';
import localBeautyImg from '../assets/Beauty.png';
import dealsHeroImg from '../assets/deals_hero.png';

type FlashDealProduct = {
  id: number;
  title: string;
  category: string;
  price: number;
  originalPrice: number;
  discountPct: number;
  rating: number;
  image: string;
  slug: string;
};

// Hardcoded mock data to match the UI perfectly
const FLASH_DEALS: FlashDealProduct[] = [
  {
    id: 101,
    title: 'Noise ColorFit Pro 4',
    category: 'ELECTRONICS',
    price: 69.99,
    originalPrice: 99.99,
    discountPct: 30,
    rating: 4.5,
    image: localElectronicsImg,
    slug: 'noise-colorfit-pro-4',
  },
  {
    id: 102,
    title: 'boAt Rockerz 550',
    category: 'ELECTRONICS',
    price: 39.99,
    originalPrice: 72.99,
    discountPct: 45,
    rating: 4.3,
    image: localAccessoriesImg, // using as placeholder
    slug: 'boat-rockerz-550',
  },
  {
    id: 103,
    title: 'Puma Smash v2',
    category: 'SHOES',
    price: 89.99,
    originalPrice: 112.99,
    discountPct: 20,
    rating: 4.2,
    image: localShoesImg,
    slug: 'puma-smash-v2',
  },
  {
    id: 104,
    title: 'Safari Laptop Backpack',
    category: 'ACCESSORIES',
    price: 44.99,
    originalPrice: 59.99,
    discountPct: 25,
    rating: 4.2,
    image: localClothingImg,
    slug: 'safari-laptop-backpack',
  }
];

const CATEGORY_DEALS = [
  { name: 'Electronics', discount: 'Up to 50% Off', image: localElectronicsImg },
  { name: 'Clothing', discount: 'Up to 40% Off', image: localClothingImg },
  { name: 'Shoes', discount: 'Up to 45% Off', image: localShoesImg },
  { name: 'Beauty', discount: 'Up to 35% Off', image: localBeautyImg },
  { name: 'Accessories', discount: 'Up to 30% Off', image: localAccessoriesImg },
];

function HeartIconEmpty() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="deals-star-rating">
      {[...Array(fullStars)].map((_, i) => <span key={`f-${i}`} className="star full">★</span>)}
      {hasHalfStar && <span className="star half">★</span>}
      {[...Array(emptyStars)].map((_, i) => <span key={`e-${i}`} className="star empty">★</span>)}
      <span className="rating-text">({rating})</span>
    </div>
  );
}

function DiscountTagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M6 20l6.5-6.5A2.5 2.5 0 0012 10a2.5 2.5 0 00-3.5 0L2 16.5V22h5.5z" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14l-1.121 2.121z" />
    </svg>
  );
}

export default function Deals() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 14, seconds: 36 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 0; minutes = 0; seconds = 0; // stop
            }
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="deals-page-container page-shell">
      {/* 1. Hero Banner */}
      <div className="deals-hero-banner">
        <div className="deals-hero-content">
          <div className="deals-pill-tag">
            <span className="tag-icon">🏷️</span>
            <span>TODAY'S BEST DEALS</span>
          </div>
          <h1 className="hero-title">UP TO <span className="gradient-purple-text">50% OFF</span></h1>
          <p className="hero-subtitle">Limited Time Offers on Top Products</p>
          
          <div className="hero-features-row">
            <div className="hero-feature-item">
              <span className="feature-icon bg-purple-soft"><DiscountTagIcon /></span>
              <div className="feature-meta">
                <strong>Big Savings</strong>
                <span>Top Brands</span>
              </div>
            </div>
            <div className="hero-feature-item">
              <span className="feature-icon bg-blue-soft"><ShieldCheckIcon /></span>
              <div className="feature-meta">
                <strong>100% Secure</strong>
                <span>Safe Shopping</span>
              </div>
            </div>
            <div className="hero-feature-item">
              <span className="feature-icon bg-truck-soft"><TruckIcon /></span>
              <div className="feature-meta">
                <strong>Fast Delivery</strong>
                <span>At Your Doorstep</span>
              </div>
            </div>
          </div>

          <div className="hero-action-area">
            <button className="deals-shop-all-btn" onClick={() => navigate('/products?sort=price-low')}>
              Shop All Deals &nbsp;&nbsp;➔
            </button>
            <span className="hurry-timer-label">⏰ Hurry Up! Offer Ends Soon</span>
          </div>

          <div className="hero-social-proof">
            <div className="avatar-group">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="user" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="user" />
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="user" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="user" />
            </div>
            <div className="proof-info">
              <strong>10K+ Happy Customers</strong>
              <div className="stars-row">★★★★★</div>
            </div>
            <div className="proof-divider" />
            <div className="trust-info">
              <span className="trust-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20" style={{ color: '#ef4444' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </span>
              <div className="trust-text">
                <strong>Trusted by</strong>
                <span>Thousands</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="deals-hero-image-stage">
          <div className="stage-image-wrapper">
            <img src={dealsHeroImg} alt="ShopHub Deals Hero Stage" />
          </div>

          <div className="floating-popup popup-mega-discount">
            <span className="popup-icon purple-bg"><DiscountTagIcon /></span>
            <div className="popup-content">
              <strong>Mega Discount</strong>
              <span>Up to <span className="highlight-text-purple">50% OFF</span> on selected items</span>
            </div>
          </div>

          <div className="floating-popup popup-hot-deal">
            <span className="popup-icon orange-bg"><FlameIcon /></span>
            <div className="popup-content">
              <strong>Hot Deal</strong>
              <span>Limited stock <span className="highlight-text-orange">Don't miss out!</span></span>
            </div>
          </div>

          <div className="floating-popup popup-secure-checkout">
            <span className="popup-icon blue-bg"><ShieldCheckIcon /></span>
            <div className="popup-content">
              <strong>Secure Checkout</strong>
              <span>100% safe & secure payments</span>
            </div>
          </div>

          <div className="floating-popup popup-fast-delivery">
            <span className="popup-icon truck-bg"><TruckIcon /></span>
            <div className="popup-content">
              <strong>Fast Delivery</strong>
              <span>Quick delivery <span className="highlight-text-blue">at your doorstep</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Flash Deals Section */}
      <section className="flash-deals-section">
        <div className="flash-deals-header">
          <div className="flash-deals-title-area">
            <h2>🔥 Flash Deals</h2>
          </div>
          <div className="flash-deals-timer-area">
            <span className="timer-label">Deal ends in</span>
            <div className="countdown-timer">
              <div className="time-box">
                <span className="num">{formatTime(timeLeft.hours)}</span>
                <span className="lbl">HRS</span>
              </div>
              <span className="colon">:</span>
              <div className="time-box">
                <span className="num">{formatTime(timeLeft.minutes)}</span>
                <span className="lbl">MINS</span>
              </div>
              <span className="colon">:</span>
              <div className="time-box">
                <span className="num">{formatTime(timeLeft.seconds)}</span>
                <span className="lbl">SECS</span>
              </div>
            </div>
          </div>
        </div>

        <div className="deals-product-grid">
          {FLASH_DEALS.map((product) => (
            <article key={product.id} className="deals-product-card" onClick={() => navigate(`/products`)}>
              <div className="deals-card-img-wrap">
                <span className="discount-badge">{product.discountPct}% OFF</span>
                <button className="wishlist-btn-small" aria-label="Add to wishlist"><HeartIconEmpty /></button>
                <img src={product.image} alt={product.title} />
              </div>
              
              <div className="deals-card-info">
                <span className="item-category">{product.category}</span>
                <h3 className="item-title">{product.title}</h3>
                
                <div className="item-price-row">
                  <span className="current-price">${product.price.toFixed(2)}</span>
                  <span className="original-price">${product.originalPrice.toFixed(2)}</span>
                </div>
                
                <StarRating rating={product.rating} />
                
                <button 
                  className="add-to-cart-deals-btn"
                  onClick={(e) => { e.stopPropagation(); navigate('/cart'); }}
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. More Deals by Category */}
      <section className="category-deals-section">
        <h2>More Deals by Category</h2>
        <div className="deals-category-grid">
          {CATEGORY_DEALS.map((cat, idx) => (
            <div key={idx} className="deal-cat-box" onClick={() => navigate(`/categories`)}>
              <div className="cat-box-img-wrap">
                <img src={cat.image} alt={cat.name} />
              </div>
              <h4>{cat.name}</h4>
              <span>{cat.discount}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Bottom Banner */}
      <div className="deals-bottom-banner">
        <div className="bottom-banner-icon">
          <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
            <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
          </svg>
        </div>
        <div className="bottom-banner-content">
          <h3>Don't Miss Out!</h3>
          <p>New deals every day. Shop now and save big!</p>
        </div>
        <button className="deals-shop-all-btn" onClick={() => navigate('/products')}>
          Shop All Deals →
        </button>
      </div>
    </div>
  );
}
