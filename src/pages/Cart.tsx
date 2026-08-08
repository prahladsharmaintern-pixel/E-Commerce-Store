import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types/product';
import CheckoutModal, { CartItem } from '../components/Checkout/CheckoutModal';

type CartRowProps = CartItem & {
  onRemove: (id: number | string) => void;
  onUpdateQuantity: (id: number | string, delta: number) => void;
};

function CartRow({
  id,
  name,
  category,
  price,
  numericPrice,
  image,
  quantity,
  slug,
  onRemove,
  onUpdateQuantity,
}: CartRowProps) {
  const itemTotal = (numericPrice * quantity).toFixed(2);

  return (
    <div className="cart-row">
      <div className="cart-item">
        <Link to={`/product/${slug}`} className="cart-thumb">
          <img src={image} alt={name} />
        </Link>

        <div className="cart-item-copy">
          <Link to={`/product/${slug}`}>
            <h4>{name}</h4>
          </Link>
          <span className="cart-item-category">{category}</span>
          <span className="cart-unit-price">{price} each</span>
        </div>
      </div>

      <div className="cart-qty">
        <button
          type="button"
          onClick={() => onUpdateQuantity(id, -1)}
          aria-label={`Decrease quantity of ${name}`}
        >
          −
        </button>
        <span>{quantity}</span>
        <button
          type="button"
          onClick={() => onUpdateQuantity(id, 1)}
          aria-label={`Increase quantity of ${name}`}
        >
          +
        </button>
      </div>

      <strong className="cart-item-price">${itemTotal}</strong>

      <button
        className="cart-trash"
        type="button"
        aria-label={`Remove ${name} from cart`}
        onClick={() => onRemove(id)}
        title="Remove item"
      >
        🗑
      </button>
    </div>
  );
}

type ShoppingCartProps = {
  cartItems: CartItem[];
  onRemoveFromCart: (id: number | string) => void;
  onUpdateQuantity: (id: number | string, delta: number) => void;
  onClearCart: () => void;
};

export default function ShoppingCart({
  cartItems,
  onRemoveFromCart,
  onUpdateQuantity,
  onClearCart,
}: ShoppingCartProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const rawSubtotal = cartItems.reduce((sum, item) => sum + item.numericPrice * item.quantity, 0);
  const discountAmount = rawSubtotal * (discountPercent / 100);
  const subtotal = Math.max(0, rawSubtotal - discountAmount);
  const shipping = subtotal > 50 || cartItems.length === 0 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    const code = promoCode.trim().toUpperCase();
    if (code === 'PROMO10' || code === 'SAVE10' || code === 'SHOP10') {
      setDiscountPercent(10);
      setPromoSuccess('10% Promo Discount Applied!');
    } else if (code === 'BIG20' || code === 'SAVE20') {
      setDiscountPercent(20);
      setPromoSuccess('20% Mega Discount Applied!');
    } else {
      setPromoError('Invalid coupon code. Try "PROMO10" or "BIG20"');
    }
  };

  return (
    <section className="shopping-cart-section page-shell" aria-labelledby="shopping-cart-title">
      <div className="cart-header-row">
        <div>
          <h1 id="shopping-cart-title">Your Shopping Cart</h1>
          <p className="shopping-cart-count">
            {itemCount} item{itemCount !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        {cartItems.length > 0 && (
          <button type="button" className="clear-cart-btn" onClick={onClearCart}>
            🗑️ Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart-card">
          <div className="empty-cart-icon" aria-hidden="true">🛒</div>
          <h2>Your Cart is Currently Empty</h2>
          <p>Looks like you haven't added any products to your shopping bag yet.</p>
          <Link className="empty-cart-button" to="/products">
            Explore DummyJSON Products
          </Link>
        </div>
      ) : (
        <div className="shopping-cart-grid">
          <div className="cart-list">
            <div className="cart-list-header">
              <span>Item</span>
              <span>Quantity</span>
              <span>Total</span>
              <span>Action</span>
            </div>

            {cartItems.map((item) => (
              <CartRow
                key={item.id}
                {...item}
                onRemove={onRemoveFromCart}
                onUpdateQuantity={onUpdateQuantity}
              />
            ))}

            <div className="promo-box-container">
              <form onSubmit={handleApplyPromo} className="promo-form">
                <input
                  type="text"
                  placeholder="Have a promo code? (Try PROMO10 or BIG20)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button type="submit" className="apply-promo-btn">
                  Apply Coupon
                </button>
              </form>
              {promoError && <p className="promo-msg error">{promoError}</p>}
              {promoSuccess && <p className="promo-msg success">{promoSuccess}</p>}
            </div>
          </div>

          <aside className="order-summary" aria-label="Order summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Bag Subtotal</span>
              <strong>${rawSubtotal.toFixed(2)}</strong>
            </div>

            {discountPercent > 0 && (
              <div className="summary-row discount">
                <span>Promo Discount ({discountPercent}%)</span>
                <strong>-${discountAmount.toFixed(2)}</strong>
              </div>
            )}

            <div className="summary-row">
              <span>Estimated Shipping</span>
              <strong>{shipping === 0 ? <span className="free-badge">FREE</span> : `$${shipping.toFixed(2)}`}</strong>
            </div>

            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <strong>${tax.toFixed(2)}</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <button
              className="checkout-btn"
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
            >
              Proceed to Checkout (${total.toFixed(2)})
            </button>

            <Link className="continue-btn" to="/products">
              ← Continue Shopping
            </Link>

            
          </aside>
        </div>
      )}

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        subtotal={subtotal}
        tax={tax}
        total={total}
        onOrderComplete={onClearCart}
      />
    </section>
  );
}
