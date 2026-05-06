import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../utils/api';
import toast from 'react-hot-toast';
import './CheckoutPage.css';

const PAYMENT_METHODS = [
  { value: 'COD', label: '💵 Cash on Delivery' },
  { value: 'UPI', label: '📱 UPI Payment' },
  { value: 'Card', label: '💳 Credit/Debit Card' },
  { value: 'NetBanking', label: '🏦 Net Banking' },
];

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1=address, 2=payment, 3=review
  const [loading, setLoading] = useState(false);
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India'
  });
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const tax = Math.round(cart.totalPrice * 0.18 * 100) / 100;
  const shipping = cart.totalPrice > 499 ? 0 : 49;
  const grandTotal = cart.totalPrice + tax + shipping;

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address.fullName || !address.street || !address.city || !address.state || !address.zipCode) {
      toast.error('Please fill all address fields');
      return;
    }
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const { data } = await createOrder({ shippingAddress: address, paymentMethod });
      toast.success('Order placed successfully! 🎉');
      navigate(`/order-success/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const steps = ['Address', 'Payment', 'Review Order'];

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <svg width="100" height="32" viewBox="0 0 100 32">
          <text x="0" y="26" fontSize="26" fontWeight="800" fill="white" fontFamily="'Inter', sans-serif">amazon</text>
          <path d="M4 30 Q26 36 56 30" stroke="#f90" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </svg>
        <h1>Secure Checkout 🔒</h1>
      </div>

      {/* Step Indicator */}
      <div className="checkout-steps">
        {steps.map((s, i) => (
          <div key={i} className={`checkout-step ${i + 1 === step ? 'active' : ''} ${i + 1 < step ? 'done' : ''}`}>
            <div className="step-circle">{i + 1 < step ? '✓' : i + 1}</div>
            <span>{s}</span>
            {i < steps.length - 1 && <div className="step-line" />}
          </div>
        ))}
      </div>

      <div className="checkout-body">
        <div className="checkout-main">
          {/* STEP 1: Address */}
          {step === 1 && (
            <div className="checkout-card">
              <h2>Shipping Address</h2>
              <form onSubmit={handleAddressSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Street Address</label>
                  <input placeholder="House No., Building, Street, Area" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input value={address.city} onChange={e => setAddress({...address, city: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input value={address.state} onChange={e => setAddress({...address, state: e.target.value})} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>ZIP / PIN Code</label>
                    <input value={address.zipCode} onChange={e => setAddress({...address, zipCode: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <select value={address.country} onChange={e => setAddress({...address, country: e.target.value})}>
                      <option>India</option>
                      <option>USA</option>
                      <option>UK</option>
                      <option>Canada</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-lg">Continue to Payment →</button>
              </form>
            </div>
          )}

          {/* STEP 2: Payment */}
          {step === 2 && (
            <div className="checkout-card">
              <h2>Payment Method</h2>
              <div className="payment-options">
                {PAYMENT_METHODS.map(pm => (
                  <label key={pm.value} className={`payment-option ${paymentMethod === pm.value ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value={pm.value}
                      checked={paymentMethod === pm.value}
                      onChange={e => setPaymentMethod(e.target.value)}
                    />
                    <span>{pm.label}</span>
                  </label>
                ))}
              </div>
              <div className="checkout-nav-btns">
                <button className="btn btn-secondary" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-primary btn-lg" onClick={() => setStep(3)}>Review Order →</button>
              </div>
            </div>
          )}

          {/* STEP 3: Review */}
          {step === 3 && (
            <div className="checkout-card">
              <h2>Review Your Order</h2>

              <div className="review-section">
                <h4>Shipping to</h4>
                <p>{address.fullName}</p>
                <p>{address.street}, {address.city}, {address.state} - {address.zipCode}</p>
                <p>{address.country}</p>
                <button className="change-btn" onClick={() => setStep(1)}>Change</button>
              </div>

              <div className="review-section">
                <h4>Payment Method</h4>
                <p>{PAYMENT_METHODS.find(p => p.value === paymentMethod)?.label}</p>
                <button className="change-btn" onClick={() => setStep(2)}>Change</button>
              </div>

              <div className="review-section">
                <h4>Items ({cart.totalItems})</h4>
                {cart.items.map(item => (
                  <div key={item.product._id} className="review-item">
                    <img
                      src={item.product.images?.[0] || `https://picsum.photos/seed/${item.product._id}/60/60`}
                      alt={item.product.title}
                    />
                    <div className="review-item-info">
                      <p className="review-item-title">{item.product.title}</p>
                      <p>Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</p>
                    </div>
                    <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
                  </div>
                ))}
              </div>

              <div className="checkout-nav-btns">
                <button className="btn btn-secondary" onClick={() => setStep(2)}>← Back</button>
                <button className="btn btn-orange btn-lg" onClick={handlePlaceOrder} disabled={loading}>
                  {loading ? 'Placing Order...' : '🎉 Place Order'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="checkout-summary">
          <div className="summary-card">
            <h3>Order Summary</h3>
            <div className="summary-line"><span>Items ({cart.totalItems})</span><span>₹{cart.totalPrice.toLocaleString('en-IN')}</span></div>
            <div className="summary-line"><span>GST (18%)</span><span>₹{tax.toLocaleString('en-IN')}</span></div>
            <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? <span style={{color:'#007600'}}>FREE</span> : `₹${shipping}`}</span></div>
            <div className="summary-divider" />
            <div className="summary-total"><strong>Order Total</strong><strong style={{color:'#B12704'}}>₹{grandTotal.toLocaleString('en-IN')}</strong></div>
            <div className="secure-badge">🔒 Secure SSL Encrypted Checkout</div>
          </div>
        </div>
      </div>
    </div>
  );
}
