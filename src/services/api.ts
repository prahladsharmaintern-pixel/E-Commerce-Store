export async function fetchProducts() {
  const products = [
    {
      category: 'Electronics',
      name: 'Wireless Headphones',
      slug: 'wireless-headphones',
      price: '$59.99',
      rating: '126',
      image: '/src/assets/product/wireless headphone.webp',
      featured: false,
    },
    {
      category: 'Electronics',
      name: 'Smart Watch',
      slug: 'smart-watch',
      price: '$129.99',
      rating: '99',
      image: '/src/assets/product/smart Watch.webp',
      featured: true,
    },
    {
      category: 'Bags',
      name: 'Minimalist Backpack',
      slug: 'minimalist-backpack',
      price: '$48.99',
      rating: '64',
      image: '/src/assets/Accessories.png',
      featured: false,
    },
    {
      category: 'Shoes',
      name: 'Nike Air Max',
      slug: 'nike-air-max',
      price: '$89.99',
      rating: '107',
      image: '/src/assets/shoes.png',
      featured: false,
    },
    {
      category: 'Clothing',
      name: 'Denim Jacket',
      slug: 'denim-jacket',
      price: '$68.99',
      rating: '76',
      image: '/src/assets/clothing.png',
      featured: false,
    },
    {
      category: 'Accessories',
      name: 'Sunglasses',
      slug: 'sunglasses',
      price: '$29.99',
      rating: '54',
      image: '/src/assets/Beauty.png',
      featured: false,
    },
  ]

  return new Promise((resolve) => {
    window.setTimeout(() => resolve(products), 500)
  })
}

