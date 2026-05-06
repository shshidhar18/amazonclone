// OrderSuccessPage.jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getOrder } from '../utils/api';

export function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    getOrder(id).then(({ data }) => setOrder(data.order)).catch(console.error);
  }, [id]);

  return (
    <div style={{ maxWidth: 700, margin: '60px auto', padding: 24, textAlign: 'center' }}>
      <div style={{ fontSize: 80 }}>🎉</div>
      <h1 style={{ fontSize: 28, color: '#007600', marginBottom: 12 }}>Order Placed Successfully!</h1>
      <p style={{ color: '#565959', marginBottom: 24 }}>
        Thank you for shopping! Your order <strong>#{id.slice(-8).toUpperCase()}</strong> has been placed.
      </p>
      {order && (
        <div style={{ background: '#f7f8f8', borderRadius: 8, padding: 20, marginBottom: 24, textAlign: 'left' }}>
          <h3 style={{ marginBottom: 12 }}>Order Summary</h3>
          {order.orderItems.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 10, alignItems: 'center' }}>
              <img src={item.image} alt={item.title} style={{ width: 50, height: 50, objectFit: 'contain', border: '1px solid #ddd', borderRadius: 4 }} />
              <div style={{ flex: 1, fontSize: 13 }}>
                <p>{item.title}</p>
                <p style={{ color: '#565959' }}>Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</p>
              </div>
              <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #ddd', paddingTop: 12, marginTop: 8 }}>
            <strong>Total: ₹{order.totalPrice.toLocaleString('en-IN')}</strong>
          </div>
        </div>
      )}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <Link to="/orders" className="btn btn-primary">View My Orders</Link>
        <Link to="/products" className="btn btn-secondary">Continue Shopping</Link>
      </div>
    </div>
  );
}

export default OrderSuccessPage;
