import { Product } from '../types/product';
import wirelessHeadphoneImg from '../assets/product/wireless headphone.webp';
import smartWatchImg from '../assets/product/smart Watch.webp';
import accessoriesImg from '../assets/Accessories.png';
import shoesImg from '../assets/shoes.png';
import clothingImg from '../assets/clothing.png';
import beautyImg from '../assets/Beauty.png';

const DUMMY_JSON_URL = 'https://dummyjson.com/products?limit=100';

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 101,
    name: 'Wireless Headphones',
    title: 'Wireless Headphones',
    slug: 'wireless-headphones-101',
    category: 'Electronics',
    price: '$59.99',
    numericPrice: 59.99,
    originalPrice: '$79.99',
    discountPercentage: 25,
    rating: '4.8',
    numericRating: 4.8,
    image: wirelessHeadphoneImg,
    images: [wirelessHeadphoneImg],
    description: 'High quality noise-cancelling wireless headphones with 30h battery life and deep bass.',
    stock: 24,
    featured: true,
    brand: 'AudioTech',
  },
  {
    id: 102,
    name: 'Smart Watch Series 7',
    title: 'Smart Watch Series 7',
    slug: 'smart-watch-series-7-102',
    category: 'Electronics',
    price: '$129.99',
    numericPrice: 129.99,
    originalPrice: '$159.99',
    discountPercentage: 18,
    rating: '4.7',
    numericRating: 4.7,
    image: smartWatchImg,
    images: [smartWatchImg],
    description: 'Modern smartwatch with heart rate monitoring, OLED display, GPS and sleep tracking.',
    stock: 15,
    featured: true,
    brand: 'FitPulse',
  },
  {
    id: 103,
    name: 'Minimalist Urban Backpack',
    title: 'Minimalist Urban Backpack',
    slug: 'minimalist-urban-backpack-103',
    category: 'Accessories',
    price: '$48.99',
    numericPrice: 48.99,
    originalPrice: '$59.99',
    discountPercentage: 18,
    rating: '4.5',
    numericRating: 4.5,
    image: accessoriesImg,
    images: [accessoriesImg],
    description: 'Water-resistant daily laptop backpack with ergonomic shoulder straps and USB port.',
    stock: 30,
    featured: false,
    brand: 'UrbanCraft',
  },
  {
    id: 104,
    name: 'Nike Air Max Pro',
    title: 'Nike Air Max Pro',
    slug: 'nike-air-max-pro-104',
    category: 'Shoes',
    price: '$89.99',
    numericPrice: 89.99,
    originalPrice: '$110.00',
    discountPercentage: 18,
    rating: '4.9',
    numericRating: 4.9,
    image: shoesImg,
    images: [shoesImg],
    description: 'Ultra comfortable responsive cushioning athletic running sneakers for performance.',
    stock: 10,
    featured: true,
    brand: 'Nike',
  },
  {
    id: 105,
    name: 'Vintage Denim Jacket',
    title: 'Vintage Denim Jacket',
    slug: 'vintage-denim-jacket-105',
    category: 'Clothing',
    price: '$68.99',
    numericPrice: 68.99,
    originalPrice: '$85.00',
    discountPercentage: 18,
    rating: '4.6',
    numericRating: 4.6,
    image: clothingImg,
    images: [clothingImg],
    description: 'Classic durable cotton denim jacket suitable for casual outings in all seasons.',
    stock: 18,
    featured: false,
    brand: 'DenimCo',
  },
  {
    id: 106,
    name: 'Luxury Designer Sunglasses',
    title: 'Luxury Designer Sunglasses',
    slug: 'luxury-designer-sunglasses-106',
    category: 'Beauty',
    price: '$29.99',
    numericPrice: 29.99,
    originalPrice: '$39.99',
    discountPercentage: 25,
    rating: '4.4',
    numericRating: 4.4,
    image: beautyImg,
    images: [beautyImg],
    description: 'UV400 protection polarized stylish designer sunglasses with metallic frame.',
    stock: 45,
    featured: false,
    brand: 'SunGlow',
  },
  {
    id: 107,
    name: 'Pro Wireless Earbuds',
    title: 'Pro Wireless Earbuds',
    slug: 'pro-wireless-earbuds-107',
    category: 'Electronics',
    price: '$79.99',
    numericPrice: 79.99,
    originalPrice: '$99.99',
    discountPercentage: 20,
    rating: '4.8',
    numericRating: 4.8,
    image: wirelessHeadphoneImg,
    images: [wirelessHeadphoneImg],
    description: 'Compact wireless earbuds with active noise cancellation and wireless charging case.',
    stock: 35,
    featured: true,
    brand: 'AudioTech',
  },
  {
    id: 108,
    name: 'Casual Leather Sneakers',
    title: 'Casual Leather Sneakers',
    slug: 'casual-leather-sneakers-108',
    category: 'Shoes',
    price: '$95.00',
    numericPrice: 95.00,
    originalPrice: '$120.00',
    discountPercentage: 21,
    rating: '4.7',
    numericRating: 4.7,
    image: shoesImg,
    images: [shoesImg],
    description: 'Handcrafted genuine leather sneakers with cushioned insoles for all-day comfort.',
    stock: 22,
    featured: true,
    brand: 'CraftFootwear',
  },
];

function formatCategoryName(category: string): string {
  const catMap: Record<string, string> = {
    beauty: 'Beauty',
    fragrances: 'Beauty',
    furniture: 'Home & Living',
    groceries: 'Home & Living',
    'home-decoration': 'Home & Living',
    'kitchen-accessories': 'Home & Living',
    laptops: 'Electronics',
    smartphones: 'Electronics',
    tablets: 'Electronics',
    'mobile-accessories': 'Electronics',
    'mens-shirts': 'Clothing',
    'mens-shoes': 'Shoes',
    'mens-watches': 'Accessories',
    'womens-bags': 'Accessories',
    'womens-dresses': 'Clothing',
    'womens-jewellery': 'Accessories',
    'womens-shoes': 'Shoes',
    'womens-watches': 'Accessories',
    sunglasses: 'Accessories',
    'sports-accessories': 'Accessories',
    motorcycle: 'Electronics',
    vehicle: 'Electronics',
  };

  if (catMap[category]) return catMap[category];
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function normalizeRawProduct(item: any): Product {
  const rawTitle = item.title || item.name || 'Unnamed Product';
  const categoryName = formatCategoryName(item.category || 'General');
  const priceNum = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
  const ratingNum = typeof item.rating === 'number' ? item.rating : parseFloat(item.rating) || 4.5;
  const discount = item.discountPercentage || 0;
  const origPrice = discount > 0 ? (priceNum / (1 - discount / 100)).toFixed(2) : null;
  const slug = `${rawTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${item.id}`;

  const imageList = Array.isArray(item.images) && item.images.length > 0
    ? item.images
    : [item.thumbnail || item.image || wirelessHeadphoneImg];

  return {
    id: item.id,
    name: rawTitle,
    title: rawTitle,
    slug,
    category: categoryName,
    price: `$${priceNum.toFixed(2)}`,
    numericPrice: priceNum,
    originalPrice: origPrice ? `$${origPrice}` : undefined,
    discountPercentage: Math.round(discount),
    rating: ratingNum.toFixed(1),
    numericRating: ratingNum,
    image: item.thumbnail || imageList[0],
    images: imageList,
    description: item.description || 'Premium quality item built to elevate your lifestyle.',
    stock: item.stock ?? 20,
    featured: ratingNum >= 4.7 || (item.id % 5 === 0),
    brand: item.brand || 'Premium Brand',
  };
}

export async function fetchProducts(): Promise<Product[]> {
  const urlParams = new URLSearchParams(window.location.search);

  // Testing Switch 1: Force API error state to test Retry Button
  if (urlParams.get('simulateError') === 'true') {
    throw new Error('Simulated network failure (simulateError=true). Click Retry to reload.');
  }

  // Testing Switch 2: Force Local Mock Fallback Dataset
  if (urlParams.get('forceFallback') === 'true') {
    console.info('Using forced local mock fallback dataset (forceFallback=true).');
    return new Promise((resolve) => setTimeout(() => resolve(FALLBACK_PRODUCTS), 400));
  }

  try {
    const response = await fetch(DUMMY_JSON_URL);
    if (!response.ok) {
      throw new Error(`DummyJSON API server error (${response.status}).`);
    }
    const data = await response.json();
    if (!data || !Array.isArray(data.products)) {
      throw new Error('Invalid product data returned from DummyJSON API.');
    }

    const normalized = data.products.map(normalizeRawProduct);
    return normalized;
  } catch (error) {
    console.warn('DummyJSON API fetch failed, seamlessly falling back to local dataset:', error);
    return FALLBACK_PRODUCTS;
  }
}

export async function fetchProductBySlug(slug: string, existingProducts: Product[] = []): Promise<Product | undefined> {
  let found = existingProducts.find((p) => p.slug === slug);
  if (found) return found;

  const idMatch = slug.match(/-(\d+)$/);
  if (idMatch) {
    const id = idMatch[1];
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      if (res.ok) {
        const item = await res.json();
        return normalizeRawProduct(item);
      }
    } catch (e) {
      console.error('Failed to fetch product detail from DummyJSON:', e);
    }
  }

  return FALLBACK_PRODUCTS.find((p) => p.slug === slug || p.id.toString() === slug);
}
