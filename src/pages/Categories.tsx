import React from 'react';
import { useNavigate } from 'react-router-dom';
import localElectronicsImg from '../assets/Electronics.png';
import localClothingImg from '../assets/clothing.png';
import localShoesImg from '../assets/shoes.png';
import localAccessoriesImg from '../assets/Accessories.png';
import localHomeLivingImg from '../assets/Home & Living.png';
import localBeautyImg from '../assets/Beauty.png';

type CategoryItem = {
  id: string;
  name: string;
  count: string;
  image: string;
  fallbackImage: string;
  bgColor: string;
};

const CATEGORIES_DATA: CategoryItem[] = [
  {
    id: 'Electronics',
    name: 'Electronics',
    count: '120 Products',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    fallbackImage: localElectronicsImg,
    bgColor: '#f3e8ff',
  },
  {
    id: 'Clothing',
    name: 'Clothing',
    count: '85 Products',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    fallbackImage: localClothingImg,
    bgColor: '#ffedd5',
  },
  {
    id: 'Shoes',
    name: 'Shoes',
    count: '64 Products',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
    fallbackImage: localShoesImg,
    bgColor: '#dcfce7',
  },
  {
    id: 'Accessories',
    name: 'Accessories',
    count: '72 Products',
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80',
    fallbackImage: localAccessoriesImg,
    bgColor: '#fef3c7',
  },
  {
    id: 'Home & Living',
    name: 'Home & Living',
    count: '95 Products',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
    fallbackImage: localHomeLivingImg,
    bgColor: '#e0f2fe',
  },
  {
    id: 'Beauty',
    name: 'Beauty',
    count: '53 Products',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    fallbackImage: localBeautyImg,
    bgColor: '#ffe4e6',
  },
];

type CategoriesProps = {
  onSelectCategory?: (category: string) => void;
};

export default function Categories({ onSelectCategory }: CategoriesProps) {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName: string) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    } else {
      navigate(`/products?category=${encodeURIComponent(categoryName)}`);
    }
  };

  return (
    <section className="categories-page-section page-shell" aria-labelledby="shop-by-category-title">
      <div className="categories-page-header">
        <h1 id="shop-by-category-title">Shop by Category</h1>
        <p>Explore products that match your style</p>
      </div>

      <div className="categories-page-grid">
        {CATEGORIES_DATA.map((cat) => (
          <article
            key={cat.id}
            className="category-page-card"
            onClick={() => handleCategoryClick(cat.name)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleCategoryClick(cat.name);
            }}
          >
            <div className="category-card-img-wrap" style={{ backgroundColor: cat.bgColor }}>
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = cat.fallbackImage;
                }}
              />
            </div>

            <div className="category-card-info">
              <h2>{cat.name}</h2>
              <p className="category-card-count">{cat.count}</p>
              <button
                type="button"
                className="category-shop-now-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCategoryClick(cat.name);
                }}
              >
                Shop Now →
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
