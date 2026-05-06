import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiMinus, FiPlus, FiTrash2, FiShoppingCart, FiZap } from 'react-icons/fi';
import './CartPage.css';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const tax = Math.round(cart.totalPrice * 0.18 * 100) / 100;
  const shipping = cart.totalPrice > 499 ? 0 : 49;
  const grandTotal = cart.totalPrice + tax + shipping;

  if (cart.items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="cart-empty-inner">
          <FiShoppingCart size={80} className="cart-empty-icon" />
          <h2>Your Amazon Cart is empty</h2>
          <p>Your shopping cart lives here. Add items from the wishlist or browse products.</p>
          {!user && <p style={{ marginTop: 8 }}><Link to="/login">Sign in</Link> to see your saved carts</p>}
          <Link to="/products" className="btn btn-primary btn-lg" style={{ marginTop: 24 }}>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-inner">
        {/* Cart Items */}
        <div className="cart-items-section">
          <div className="cart-header">
            <h1>Shopping Cart</h1>
            <button className="deselect-btn" onClick={clearCart}>Deselect all items</button>
          </div>

          {cart.items.map(item => {
            const product = item.product;
            if (!product) return null;
            const imageUrl = product.images?.[0] || `https://picsum.photos/seed/${item.product?._id || Math.random()}/200/200`;

            return (
              <div key={item.product._id || item._id} className="cart-item">
                <Link to={`/products/${product._id}`} className="cart-item-image">
                  <img src={imageUrl} alt={product.title} />
                </Link>

                <div className="cart-item-details">
                  <Link to={`/products/${product._id}`} className="cart-item-title">
                    {product.title}
                  </Link>

                  {product.isPrime && (
                    <div className="cart-item-prime">
                      <span>prime</span> FREE Delivery
                    </div>
                  )}

                  {product.stock > 0 ? (
                    <span className="cart-item-stock">In Stock</span>
                  ) : (
                    <span className="cart-item-oos">Out of Stock</span>
                  )}

                  <div className="cart-item-actions">
                    <div className="qty-controls">
                      <button
                        onClick={() => updateQuantity(product._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="qty-btn"
                      >
                        <FiMinus size={12} />
                      </button>
                      <span className="qty-display">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(product._id, item.quantity + 1)}
                        disabled={item.quantity >= product.stock}
                        className="qty-btn"
                      >
                        <FiPlus size={12} />
                      </button>
                    </div>

                    <span className="cart-separator">|</span>
                    <button
                      className="cart-action-link"
                      onClick={() => removeFromCart(product._id)}
                    >
                      <FiTrash2 size={13} /> Delete
                    </button>

                    <span className="cart-separator">|</span>
                    <button className="cart-action-link">Save for later</button>
                  </div>
                </div>

                <div className="cart-item-price">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  {item.quantity > 1 && (
                    <div className="cart-item-unit-price">₹{item.price.toLocaleString('en-IN')} each</div>
                  )}
                </div>
              </div>
            );
          })}

          <div className="cart-subtotal-row">
            Subtotal ({cart.totalItems} {cart.totalItems === 1 ? 'item' : 'items'}):
            <strong> ₹{cart.totalPrice.toLocaleString('en-IN')}</strong>
          </div>
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <div className="cart-summary-box">
            {shipping === 0 && (
              <div className="free-shipping-banner">
                ✅ Your order qualifies for <strong>FREE Delivery</strong>
              </div>
            )}

            <div className="summary-line">
              <span>Subtotal ({cart.totalItems} items)</span>
              <span>₹{cart.totalPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-line">
              <span>GST (18%)</span>
              <span>₹{tax.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span>{shipping === 0 ? <span style={{ color: '#007600' }}>FREE</span> : `₹${shipping}`}</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-total">
              <span>Order Total</span>
              <span>₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>

            <button
              className="btn btn-primary btn-lg btn-full checkout-btn"
              onClick={() => user ? navigate('/checkout') : navigate('/login')}
            >
              {user ? 'Proceed to Checkout' : 'Sign in to Checkout'}
            </button>

            <div className="payment-badges">
              <span>🔒 Secure Checkout</span>
              <span>💳 Multiple Payment Options</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
