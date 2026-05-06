import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../utils/api';
import { FiPackage } from 'react-icons/fi';

const STATUS_COLORS = {
  Processing: '#f0a500',
  Confirmed: '#007185',
  Shipped: '#00a8e0',
  'Out for Delivery': '#0066c0',
  Delivered: '#007600',
  Cancelled: '#b12704'
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then(({ data }) => setOrders(data.orders))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1 style={{ fontSize: 26, fontWeight: 400, marginBottom: 24, borderBottom: '1px solid #ddd', paddingBottom: 16 }}>
        Your Orders
      </h1>

      {orders.length === 0 ? (
        <div className="empty-state">
          <FiPackage size={60} />
          <h3>No orders yet</h3>
          <p>You haven't placed any orders yet</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: 20 }}>Start Shopping</Link>
        </div>
      ) : (
        orders.map(order => (
          <div key={order._id} style={{
            background: 'white',
            border: '1px solid #ddd',
            borderRadius: 8,
            marginBottom: 20,
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            {/* Order Header */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: 12,
              background: '#f7f8f8',
              padding: '12px 16px',
              borderBottom: '1px solid #ddd'
            }}>
              <div>
                <div style={{ fontSize: 11, color: '#565959', textTransform: 'uppercase', fontWeight: 600 }}>Order Placed</div>
                <div style={{ fontSize: 14 }}>{new Date(order.createdAt).toLocaleDateString()}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#565959', textTransform: 'uppercase', fontWeight: 600 }}>Total</div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>₹{order.totalPrice.toLocaleString('en-IN')}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#565959', textTransform: 'uppercase', fontWeight: 600 }}>Ship To</div>
                <div style={{ fontSize: 14 }}>{order.shippingAddress.fullName}</div>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <div style={{ fontSize: 11, color: '#565959', textTransform: 'uppercase', fontWeight: 600 }}>Order #{order._id.slice(-8).toUpperCase()}</div>
                <Link to={`/orders/${order._id}`} style={{ color: '#007185', fontSize: 13 }}>View order details</Link>
              </div>
            </div>

            {/* Order Status & Items */}
            <div style={{ padding: 16 }}>
              <div style={{
                display: 'inline-block',
                background: STATUS_COLORS[order.orderStatus] + '20',
                color: STATUS_COLORS[order.orderStatus],
                borderRadius: 20,
                padding: '4px 12px',
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 12
              }}>
                {order.orderStatus}
              </div>

              {order.orderItems.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: 70, height: 70, objectFit: 'contain', border: '1px solid #eee', borderRadius: 4 }}
                  />
                  <div>
                    <p style={{ fontSize: 14, marginBottom: 4 }}>{item.title}</p>
                    <p style={{ fontSize: 13, color: '#565959' }}>
                      Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: 12 }}>
                <Link to={`/orders/${order._id}`} className="btn btn-secondary btn-sm">View Order Details</Link>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
