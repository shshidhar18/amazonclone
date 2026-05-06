import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrderById } from '../utils/api';
import './OrderDetailPage.css';

const STATUS_STEPS = ['Processing', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const data = await getOrderById(id);
      setOrder(data.order);
    } catch (err) {
      setError('Order not found');
    } finally {
      setLoading(false);
    }
  };

  const getStepIndex = (status) => STATUS_STEPS.findIndex(s => s === status);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (error) return <div className="od-error"><p>{error}</p><Link to="/orders">Back to Orders</Link></div>;
  if (!order) return null;

  const currentStep = getStepIndex(order.orderStatus);

  return (
    <div className="od-page">
      <div className="od-container">
        <div className="od-header">
          <Link to="/orders" className="od-back">← Back to Orders</Link>
          <div className="od-title-row">
            <h1>Order Details</h1>
            <span className={`od-status-badge status-${order.orderStatus.toLowerCase().replace(/ /g, '-')}`}>
              {order.orderStatus}
            </span>
          </div>
          <p className="od-id">Order ID: <strong>{order._id}</strong></p>
          <p className="od-date">Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>

        {/* Progress Tracker */}
        <div className="od-tracker">
          <div className="od-tracker-line">
            <div className="od-tracker-fill" style={{ width: `${(currentStep / (STATUS_STEPS.length - 1)) * 100}%` }} />
          </div>
          {STATUS_STEPS.map((step, i) => (
            <div key={step} className={`od-step ${i <= currentStep ? 'completed' : ''} ${i === currentStep ? 'active' : ''}`}>
              <div className="od-step-dot">{i < currentStep ? '✓' : i + 1}</div>
              <span>{step}</span>
            </div>
          ))}
        </div>

        <div className="od-grid">
          {/* Items */}
          <div className="od-section od-items">
            <h2>Items Ordered ({order.orderItems.length})</h2>
            {order.orderItems.map((item, i) => (
              <div key={i} className="od-item">
                <img
                  src={item.image || 'https://via.placeholder.com/80x80?text=Product'}
                  alt={item.title}
                  onError={e => e.target.src = 'https://via.placeholder.com/80x80?text=Product'}
                />
                <div className="od-item-info">
                  <Link to={`/products/${item.product}`} className="od-item-title">{item.title}</Link>
                  <p className="od-item-qty">Qty: {item.quantity}</p>
                  <p className="od-item-price">₹{item.price.toLocaleString('en-IN')}</p>
                </div>
                <div className="od-item-total">₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
              </div>
            ))}
          </div>

          <div className="od-sidebar">
            {/* Shipping Address */}
            <div className="od-section">
              <h2>Delivery Address</h2>
              <div className="od-address">
                <p className="od-addr-name">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
                <p>📞 {order.shippingAddress.phone}</p>
              </div>
            </div>

            {/* Payment */}
            <div className="od-section">
              <h2>Payment Info</h2>
              <div className="od-payment">
                <div className="od-pay-row">
                  <span>Method</span>
                  <strong>{order.paymentMethod}</strong>
                </div>
                <div className="od-pay-row">
                  <span>Status</span>
                  <span className={`pay-status ${order.paymentStatus === 'Paid' ? 'paid' : 'pending'}`}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="od-section">
              <h2>Price Summary</h2>
              <div className="od-summary">
                <div className="od-sum-row"><span>Subtotal</span><span>₹{order.itemsPrice?.toLocaleString('en-IN')}</span></div>
                <div className="od-sum-row"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice}`}</span></div>
                <div className="od-sum-row"><span>GST (18%)</span><span>₹{order.taxPrice?.toLocaleString('en-IN')}</span></div>
                <div className="od-sum-row total"><span>Total</span><span>₹{order.totalPrice?.toLocaleString('en-IN')}</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
