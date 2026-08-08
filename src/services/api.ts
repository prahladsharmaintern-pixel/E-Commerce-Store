import wirelessHeadphoneImg from '../assets/product/wireless headphone.webp'
import smartWatchImg from '../assets/product/smart Watch.webp'
import accessoriesImg from '../assets/Accessories.png'
import shoesImg from '../assets/shoes.png'
import clothingImg from '../assets/clothing.png'
import beautyImg from '../assets/Beauty.png'

export async function fetchProducts() {
  const products = [
    {
      category: 'Electronics',
      name: 'Wireless Headphones',
      slug: 'wireless-headphones',
      price: '$59.99',
      rating: '126',
      image: wirelessHeadphoneImg,
      featured: false,
    },
    {
      category: 'Electronics',
      name: 'Smart Watch',
      slug: 'smart-watch',
      price: '$129.99',
      rating: '99',
      image: smartWatchImg,
      featured: true,
    },
    {
      category: 'Bags',
      name: 'Minimalist Backpack',
      slug: 'minimalist-backpack',
      price: '$48.99',
      rating: '64',
      image: accessoriesImg,
      featured: false,
    },
    {
      category: 'Shoes',
      name: 'Nike Air Max',
      slug: 'nike-air-max',
      price: '$89.99',
      rating: '107',
      image: shoesImg,
      featured: false,
    },
    {
      category: 'Clothing',
      name: 'Denim Jacket',
      slug: 'denim-jacket',
      price: '$68.99',
      rating: '76',
      image: clothingImg,
      featured: false,
    },
    {
      category: 'Accessories',
      name: 'Sunglasses',
      slug: 'sunglasses',
      price: '$29.99',
      rating: '54',
      image: beautyImg,
      featured: false,
    },
  ]

  return new Promise((resolve) => {
    window.setTimeout(() => resolve(products), 500)
  })
}


