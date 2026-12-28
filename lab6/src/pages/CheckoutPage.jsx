import { useState } from 'react';
import { Link } from 'react-router';
import { ProductIcon } from '../components/ProductIcon';
import './CheckoutPage.css';

export function CheckoutPage({ cart, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.14;
  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  if (orderPlaced) {
    return (
      <section className="order-confirmed">
        <div className="status-emoji">🎉</div>
        <h2>Order Confirmed!</h2>
        <p>Thank you for shopping at TechStore. Your items are being prepared.</p>
        <Link to="/" className="primary-link-btn">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="checkout-header">
        <h1>Checkout &amp; Cart Summary</h1>
        <Link to="/" className="continue-link">
          ← Continue Shopping
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="status-emoji">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Head back to the store to add some tech gear.</p>
          <Link to="/" className="primary-link-btn">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="checkout-layout">
          <div className="cart-list">
            {cart.map((item) => (
              <article key={item.id} className="cart-item">
                <div className="cart-item-left">
                  <div
                    className="cart-item-icon"
                    style={{ backgroundColor: `${item.color}18` }}
                  >
                    <ProductIcon type={item.icon} color={item.color} />
                  </div>
                  <div className="cart-item-info">
                    <h2>{item.name}</h2>
                    <p>
                      {item.category} · ${item.price.toFixed(2)} each
                    </p>
                  </div>
                </div>

                <div className="cart-item-controls">
                  <div className="qty-box">
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => onUpdateQuantity(item.id, -1)}
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => onUpdateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>

                  <span className="line-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="summary-card">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Items ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: '#16a34a' }}>Free</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax (14%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button
              type="button"
              className="place-order-btn"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
