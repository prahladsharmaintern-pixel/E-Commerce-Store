type CartItem = {
  name: string
  color: string
  price: string
  image: string
  quantity: number
}

type CartRowProps = CartItem & {
  onRemove: (name: string) => void
  onUpdateQuantity: (name: string, delta: number) => void
}

function CartRow({ name, color, price, image, quantity, onRemove, onUpdateQuantity }: CartRowProps) {
  return (
    <div className="cart-row">
      <div className="cart-item">
        <div className="cart-thumb">
          <img src={image} alt={name} />
        </div>

        <div className="cart-item-copy">
          <h4>{name}</h4>
          <span>{color}</span>
        </div>
      </div>

      <strong className="cart-item-price">{price}</strong>

      <div className="cart-row-actions">
        <div className="cart-qty">
          <button type="button" onClick={() => onUpdateQuantity(name, -1)}>
            −
          </button>
          <span>{quantity}</span>
          <button type="button" onClick={() => onUpdateQuantity(name, 1)}>
            +
          </button>
        </div>

        <button
          className="cart-trash"
          type="button"
          aria-label={`Remove ${name}`}
          onClick={() => onRemove(name)}
        >
          🗑
        </button>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'

type ShoppingCartProps = {
  cartItems: CartItem[]
  onRemoveFromCart: (name: string) => void
  onUpdateQuantity: (name: string, delta: number) => void
}

export default function ShoppingCart({ cartItems, onRemoveFromCart, onUpdateQuantity }: ShoppingCartProps) {
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.price.replace(/[^0-9.]/g, '')) * item.quantity,
    0,
  )
  const tax = subtotal * 0.08
  const total = subtotal + tax

  return (
    <section className="shopping-cart-section" aria-labelledby="shopping-cart-title">
      <h2 id="shopping-cart-title">Shopping Cart</h2>
      <p className="shopping-cart-count">
        {itemCount} item{itemCount !== 1 ? 's' : ''}
      </p>

      {cartItems.length === 0 ? (
        <div className="empty-cart-card">
          <div className="empty-cart-icon" aria-hidden="true">🛒</div>
          <h3>Empty Cart</h3>
          <p>Looks like you haven't added anything yet.</p>
          <Link className="empty-cart-button" to="/">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="shopping-cart-grid">
          <div className="cart-list">
            {cartItems.map((item) => (
              <CartRow
                key={item.name}
                {...item}
                onRemove={onRemoveFromCart}
                onUpdateQuantity={onUpdateQuantity}
              />
            ))}
          </div>

          <aside className="order-summary" aria-label="Order summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <strong>Free</strong>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <strong>${tax.toFixed(2)}</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <button className="checkout-btn" type="button">
              Checkout
            </button>
            <button className="continue-btn" type="button">
              Continue Shopping
            </button>
          </aside>
        </div>
      )}
    </section>
  )
}
