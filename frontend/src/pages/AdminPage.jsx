import { useState, useEffect } from 'react';
import { getAllProducts, getAllOrders, getAllUsers, createProduct, deleteProduct, updateOrderStatus } from '../utils/api';
import toast from 'react-hot-toast';
import './AdminPage.css';

const TABS = ['Dashboard', 'Products', 'Orders', 'Users'];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [productForm, setProductForm] = useState({ title: '', price: '', originalPrice: '', category: 'Electronics', brand: '', stock: '', description: '', images: [''] });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [pData, oData, uData] = await Promise.all([getAllProducts(), getAllOrders(), getAllUsers()]);
      setProducts(pData.products || []);
      setOrders(oData.orders || []);
      setUsers(uData.users || []);
    } catch { toast.error('Failed to load data'); }
    finally { setLoading(false); }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      setProducts(prev => prev.filter(p => p._id !== id));
      toast.success('Product deleted');
    } catch { toast.error('Delete failed'); }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const data = await createProduct({ ...productForm, price: Number(productForm.price), originalPrice: Number(productForm.originalPrice), stock: Number(productForm.stock) });
      setProducts(prev => [data.product, ...prev]);
      setShowAddProduct(false);
      setProductForm({ title: '', price: '', originalPrice: '', category: 'Electronics', brand: '', stock: '', description: '', images: [''] });
      toast.success('Product added!');
    } catch { toast.error('Failed to add product'); }
  };

  const handleOrderStatus = async (orderId, status) => {
    try {
      await updateOrderStatus(orderId, { status });
      setOrders(prev => prev.map(o => o._id === orderId ? {...o, orderStatus: status} : o));
      toast.success('Order status updated');
    } catch { toast.error('Update failed'); }
  };

  const stats = {
    revenue: orders.filter(o => o.paymentStatus === 'Paid').reduce((sum, o) => sum + o.totalPrice, 0),
    totalOrders: orders.length,
    totalProducts: products.length,
    totalUsers: users.length
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-header">
          <h1>🛠 Admin Dashboard</h1>
        </div>

        <div className="admin-tabs">
          {TABS.map(tab => (
            <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>{tab}</button>
          ))}
        </div>

        {/* Dashboard */}
        {activeTab === 'Dashboard' && (
          <div className="admin-dashboard">
            <div className="stats-grid">
              <div className="stat-card revenue"><div className="stat-icon">💰</div><div><p>Total Revenue</p><h3>₹{stats.revenue.toLocaleString('en-IN')}</h3></div></div>
              <div className="stat-card orders"><div className="stat-icon">📦</div><div><p>Total Orders</p><h3>{stats.totalOrders}</h3></div></div>
              <div className="stat-card products"><div className="stat-icon">🏷️</div><div><p>Products</p><h3>{stats.totalProducts}</h3></div></div>
              <div className="stat-card users"><div className="stat-icon">👥</div><div><p>Users</p><h3>{stats.totalUsers}</h3></div></div>
            </div>
            <div className="recent-orders-section">
              <h2>Recent Orders</h2>
              <table className="admin-table">
                <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {orders.slice(0, 5).map(order => (
                    <tr key={order._id}>
                      <td className="mono">#{order._id.slice(-8)}</td>
                      <td>{order.user?.name || 'N/A'}</td>
                      <td>₹{order.totalPrice?.toLocaleString('en-IN')}</td>
                      <td><span className={`badge badge-${order.orderStatus.toLowerCase().replace(/ /g, '-')}`}>{order.orderStatus}</span></td>
                      <td>{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products */}
        {activeTab === 'Products' && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>Products ({products.length})</h2>
              <button className="add-btn" onClick={() => setShowAddProduct(true)}>+ Add Product</button>
            </div>

            {showAddProduct && (
              <div className="modal-overlay" onClick={() => setShowAddProduct(false)}>
                <div className="modal" onClick={e => e.stopPropagation()}>
                  <h3>Add New Product</h3>
                  <form onSubmit={handleAddProduct} className="product-form">
                    <div className="form-row">
                      <input placeholder="Product Title *" value={productForm.title} onChange={e => setProductForm({...productForm, title: e.target.value})} required />
                      <input placeholder="Brand" value={productForm.brand} onChange={e => setProductForm({...productForm, brand: e.target.value})} />
                    </div>
                    <div className="form-row">
                      <input type="number" placeholder="Price *" value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} required />
                      <input type="number" placeholder="Original Price" value={productForm.originalPrice} onChange={e => setProductForm({...productForm, originalPrice: e.target.value})} />
                      <input type="number" placeholder="Stock *" value={productForm.stock} onChange={e => setProductForm({...productForm, stock: e.target.value})} required />
                    </div>
                    <select value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value})}>
                      {['Electronics','Clothing','Books','Home & Kitchen','Sports','Beauty','Toys','Automotive','Grocery','Other'].map(c => <option key={c}>{c}</option>)}
                    </select>
                    <textarea placeholder="Description *" value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} rows={3} required />
                    <input placeholder="Image URL" value={productForm.images[0]} onChange={e => setProductForm({...productForm, images: [e.target.value]})} />
                    <div className="modal-actions">
                      <button type="button" onClick={() => setShowAddProduct(false)}>Cancel</button>
                      <button type="submit" className="add-btn">Add Product</button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <table className="admin-table">
              <thead><tr><th>Image</th><th>Title</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
              <tbody>
                {products.map(product => (
                  <tr key={product._id}>
                    <td><img src={product.images?.[0] || 'https://via.placeholder.com/50'} alt="" className="table-img" /></td>
                    <td className="product-title-cell">{product.title}</td>
                    <td>{product.category}</td>
                    <td>₹{product.price?.toLocaleString('en-IN')}</td>
                    <td><span className={product.stock < 10 ? 'low-stock' : ''}>{product.stock}</span></td>
                    <td><button className="delete-btn" onClick={() => handleDeleteProduct(product._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Orders */}
        {activeTab === 'Orders' && (
          <div className="admin-section">
            <div className="admin-section-header"><h2>Orders ({orders.length})</h2></div>
            <table className="admin-table">
              <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Payment</th><th>Status</th><th>Update Status</th></tr></thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td className="mono">#{order._id.slice(-8)}</td>
                    <td>{order.user?.name || 'N/A'}</td>
                    <td>₹{order.totalPrice?.toLocaleString('en-IN')}</td>
                    <td><span className={`badge ${order.paymentStatus === 'Paid' ? 'badge-delivered' : 'badge-processing'}`}>{order.paymentStatus}</span></td>
                    <td><span className={`badge badge-${order.orderStatus.toLowerCase().replace(/ /g, '-')}`}>{order.orderStatus}</span></td>
                    <td>
                      <select value={order.orderStatus} onChange={e => handleOrderStatus(order._id, e.target.value)} className="status-select">
                        {['Processing','Confirmed','Shipped','Out for Delivery','Delivered','Cancelled'].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Users */}
        {activeTab === 'Users' && (
          <div className="admin-section">
            <div className="admin-section-header"><h2>Users ({users.length})</h2></div>
            <table className="admin-table">
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td><strong>{user.name}</strong></td>
                    <td>{user.email}</td>
                    <td><span className={`badge ${user.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>{user.role}</span></td>
                    <td>{new Date(user.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
