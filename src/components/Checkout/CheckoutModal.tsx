import React, { useState } from 'react';
import { Product } from '../../types/product';

export type CartItem = Product & {
  quantity: number;
};

type CheckoutModalProps = {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  onOrderComplete: () => void;
};

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  tax,
  total,
  onOrderComplete,
}: CheckoutModalProps) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card',
  });
  const [orderId, setOrderId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Valid Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Street address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP Code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const generatedId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedId);
      setStep('success');
      onOrderComplete();
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="checkout-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close-btn" type="button" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        {step === 'form' ? (
          <div className="checkout-content">
            <h2>Checkout</h2>
            <p className="checkout-subtitle">Complete your purchase safely and securely.</p>

            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-section">
                <h3>1. Shipping Information</h3>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={errors.fullName ? 'input-error' : ''}
                    />
                    {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className={errors.phone ? 'input-error' : ''}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>

                  <div className="form-field full-width">
                    <label htmlFor="address">Street Address</label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      placeholder="123 Shopping St, Apt 4B"
                      value={formData.address}
                      onChange={handleChange}
                      className={errors.address ? 'input-error' : ''}
                    />
                    {errors.address && <span className="error-text">{errors.address}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="city">City</label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      placeholder="New York"
                      value={formData.city}
                      onChange={handleChange}
                      className={errors.city ? 'input-error' : ''}
                    />
                    {errors.city && <span className="error-text">{errors.city}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="zipCode">ZIP / Postal Code</label>
                    <input
                      id="zipCode"
                      name="zipCode"
                      type="text"
                      placeholder="10001"
                      value={formData.zipCode}
                      onChange={handleChange}
                      className={errors.zipCode ? 'input-error' : ''}
                    />
                    {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>2. Payment Method</h3>
                <div className="payment-options">
                  <label className={`payment-option ${formData.paymentMethod === 'card' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleChange}
                    />
                    <span>💳 Credit / Debit Card</span>
                  </label>
                  <label className={`payment-option ${formData.paymentMethod === 'upi' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={handleChange}
                    />
                    <span>📱 UPI / Digital Wallet</span>
                  </label>
                  <label className={`payment-option ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleChange}
                    />
                    <span>💵 Cash on Delivery</span>
                  </label>
                </div>
              </div>

              <div className="checkout-summary-box">
                <div className="summary-line">
                  <span>Subtotal ({cartItems.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-line">
                  <span>Shipping</span>
                  <span className="free-tag">FREE</span>
                </div>
                <div className="summary-line">
                  <span>Estimated Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="summary-total-line">
                  <span>Order Total</span>
                  <strong>${total.toFixed(2)}</strong>
                </div>
              </div>

              <button type="submit" className="place-order-btn">
                Place Order (${total.toFixed(2)})
              </button>
            </form>
          </div>
        ) : (
          <div className="checkout-success">
            <div className="success-icon">🎉</div>
            <h2>Order Placed Successfully!</h2>
            <p className="success-msg">
              Thank you for shopping with <strong>ShopHub</strong>, {formData.fullName}! Your order details have been sent to <u>{formData.email}</u>.
            </p>
            <div className="order-receipt-box">
              <p><strong>Order ID:</strong> #{orderId}</p>
              <p><strong>Estimated Delivery:</strong> 2 - 4 Business Days</p>
              <p><strong>Total Paid:</strong> ${total.toFixed(2)}</p>
            </div>
            <button
              type="button"
              className="continue-btn primary"
              onClick={() => {
                onClose();
                setStep('form');
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
