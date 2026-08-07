type WishlistProps = {
  wishlistItems: {
    category: string
    name: string
    slug: string
    price: string
    rating: string
    image: string
  }[]
  onRemoveFromWishlist: (slug: string) => void
  onMoveAllToCart: (items: { category: string; name: string; slug: string; price: string; rating: string; image: string }[]) => void
}

export default function Wishlist({ wishlistItems, onRemoveFromWishlist, onMoveAllToCart }: WishlistProps) {
  if (wishlistItems.length === 0) {
    return <div className="wishlist-empty">Your wishlist is empty.</div>
  }

  return (
    <section className="wishlist-page">
      <div className="wishlist-header">
        <div>
          <h2>My Wishlist</h2>
          <p>{wishlistItems.length} items</p>
        </div>
        <button
          type="button"
          className="wishlist-action-btn"
          onClick={() => onMoveAllToCart(wishlistItems)}
        >
          Move All to Cart
        </button>
      </div>

      <div className="wishlist-grid">
        {wishlistItems.map((item) => (
          <article key={item.slug} className="wishlist-card">
            <button
              className="wishlist-card-heart"
              type="button"
              aria-label={`Remove ${item.name} from wishlist`}
              onClick={() => onRemoveFromWishlist(item.slug)}
            >
              ♥
            </button>
            <img src={item.image} alt={item.name} />
            <div className="wishlist-card-body">
              <h3>{item.name}</h3>
              <p>{item.price}</p>
              <button
                type="button"
                className="wishlist-card-btn"
                onClick={() => onRemoveFromWishlist(item.slug)}
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

