export interface Product {
  id: number | string;
  name: string;
  title: string;
  slug: string;
  category: string;
  price: string;
  numericPrice: number;
  originalPrice?: string;
  discountPercentage?: number;
  rating: string;
  numericRating: number;
  image: string;
  images: string[];
  description: string;
  stock: number;
  featured?: boolean;
  brand?: string;
}

export interface ProductApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
