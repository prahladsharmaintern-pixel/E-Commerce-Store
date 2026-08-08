import { Link } from 'react-router-dom';
import { Product } from '../types/product';

type WishlistProps = {
  wishlistItems: Product[];
  onRemoveFromWishlist: (id: number | string) => void;
  onMoveToCart: (product: Product) => void;
  onMoveAllToCart: () => void;
  onClearWishlist: () => void;
};

export default function Wishlist({
  wishlistItems,
  onRemoveFromWishlist,
  onMoveToCart,
  onMoveAllToCart,
  onClearWishlist,
}: WishlistProps) {
  if (wishlistItems.length === 0) {
    return (
      <section className="wishlist-page page-shell">
        <div className="empty-cart-card">
          <div className="empty-cart-icon" aria-hidden="true">♥</div>
          <h2>Your Wishlist is Empty</h2>
          <p>Save items you love by clicking the heart icon on any product card!</p>
          <Link className="empty-cart-button" to="/products">
            Discover Great Products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="wishlist-page page-shell">
      <div className="wishlist-header">
        <div>
          <h2>My Saved Wishlist</h2>
          <p>{wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved</p>
        </div>
        <div className="wishlist-actions-bar">
          <button
            type="button"
            className="wishlist-action-btn primary"
            onClick={onMoveAllToCart}
          >
            🛒 Move All to Cart
          </button>
          <button
            type="button"
            className="wishlist-action-btn secondary"
            onClick={onClearWishlist}
          >
            Clear Wishlist
          </button>
        </div>
      </div>

      <div className="wishlist-grid">
        {wishlistItems.map((item) => (
          <article key={item.id} className="wishlist-card">
            <button
              className="wishlist-card-heart active"
              type="button"
              aria-label={`Remove ${item.name} from wishlist`}
              onClick={() => onRemoveFromWishlist(item.id)}
              title="Remove from Wishlist"
            >
              ♥
            </button>
            <Link to={`/product/${item.slug}`} className="wishlist-card-img-wrap">
              <img src={item.image} alt={item.name} />
            </Link>
            <div className="wishlist-card-body">
              <span className="wishlist-category">{item.category}</span>
              <Link to={`/product/${item.slug}`}>
                <h3>{item.name}</h3>
              </Link>
              <p className="wishlist-price">{item.price}</p>
              
              <div className="wishlist-card-buttons">
                <button
                  type="button"
                  className="wishlist-card-btn primary"
                  onClick={() => onMoveToCart(item)}
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  className="wishlist-card-btn outline"
                  onClick={() => onRemoveFromWishlist(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
