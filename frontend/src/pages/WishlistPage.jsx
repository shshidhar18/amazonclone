import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getWishlist, toggleWishlist } from '../utils/api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import './WishlistPage.css';

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const data = await getWishlist();
      setWishlist(data.wishlist || []);
    } catch {
      toast.error('Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await toggleWishlist(productId);
      setWishlist(prev => prev.filter(p => p._id !== productId));
      toast.success('Removed from wishlist');
    } catch {
      toast.error('Failed to remove');
    }
  };

  const handleAddToCart = async (product) => {
    await addToCart(product._id, 1);
    toast.success('Added to cart!');
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div className="wish-page">
      <div className="wish-container">
        <h1>My Wishlist ({wishlist.length} {wishlist.length === 1 ? 'item' : 'items'})</h1>

        {wishlist.length === 0 ? (
          <div className="wish-empty">
            <div className="wish-empty-icon">💝</div>
            <h2>Your wishlist is empty</h2>
            <p>Save items you love to your wishlist and revisit them later.</p>
            <Link to="/products" className="wish-browse-btn">Browse Products</Link>
          </div>
        ) : (
          <div className="wish-grid">
            {wishlist.map(product => (
              <div key={product._id} className="wish-card">
                <button className="wish-remove-btn" onClick={() => handleRemove(product._id)} title="Remove from wishlist">✕</button>
                <Link to={`/products/${product._id}`}>
                  <img
                    src={product.images?.[0] || 'https://via.placeholder.com/200x200?text=Product'}
                    alt={product.title}
                    onError={e => e.target.src = 'https://via.placeholder.com/200x200?text=Product'}
                  />
                </Link>
                <div className="wish-card-body">
                  <Link to={`/products/${product._id}`} className="wish-card-title">{product.title}</Link>
                  <div className="wish-card-rating">
                    {'★'.repeat(Math.round(product.ratings || 0))}{'☆'.repeat(5 - Math.round(product.ratings || 0))}
                    <span>({product.numReviews || 0})</span>
                  </div>
                  <div className="wish-card-price">
                    <span className="wish-price">₹{product.price?.toLocaleString('en-IN')}</span>
                    {product.originalPrice && <span className="wish-original">₹{product.originalPrice?.toLocaleString('en-IN')}</span>}
                    {product.discount && <span className="wish-discount">{product.discount}% off</span>}
                  </div>
                  {product.stock > 0 ? (
                    <button className="wish-cart-btn" onClick={() => handleAddToCart(product)}>Add to Cart</button>
                  ) : (
                    <p className="wish-out-of-stock">Out of Stock</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
