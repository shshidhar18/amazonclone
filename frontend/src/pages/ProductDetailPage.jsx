import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProduct, addReview, toggleWishlist } from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiStar, FiHeart, FiShare2, FiShoppingCart, FiZap } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './ProductDetailPage.css';

const StarRating = ({ rating, interactive = false, onChange }) => (
  <div className="star-rating-row">
    {[1, 2, 3, 4, 5].map(i => (
      <FiStar
        key={i}
        size={interactive ? 24 : 16}
        fill={i <= rating ? '#f90' : 'none'}
        stroke={i <= rating ? '#f90' : '#ccc'}
        style={interactive ? { cursor: 'pointer' } : {}}
        onClick={() => interactive && onChange && onChange(i)}
      />
    ))}
  </div>
);

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartLoading } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProduct(id);
        setProduct(data.product);
      } catch {
        toast.error('Product not found');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    await addToCart(product._id, quantity);
  };

  const handleBuyNow = async () => {
    await addToCart(product._id, quantity);
    navigate('/cart');
  };

  const handleWishlist = async () => {
    if (!user) { toast.error('Please login first'); return; }
    const { data } = await toggleWishlist(product._id);
    toast.success(data.message);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to review'); return; }
    if (!reviewForm.comment.trim()) { toast.error('Please write a comment'); return; }
    setSubmittingReview(true);
    try {
      await addReview(product._id, reviewForm);
      toast.success('Review submitted!');
      const { data } = await getProduct(id);
      setProduct(data.product);
      setReviewForm({ rating: 5, comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const discount = product?.originalPrice > product?.price
    ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  if (loading) return (
    <div className="loading-center" style={{ minHeight: '60vh' }}>
      <div className="spinner" />
    </div>
  );

  if (!product) return null;

  const images = product.images?.length > 0
    ? product.images
    : [`https://picsum.photos/seed/${product._id}/500/500`];

  return (
    <div className="pdp-container">
      {/* Breadcrumb */}
      <div className="pdp-breadcrumb">
        <Link to="/">Home</Link> › <Link to="/products">Products</Link> › <Link to={`/products?category=${product.category}`}>{product.category}</Link> › {product.title}
      </div>

      <div className="pdp-main">
        {/* Image Gallery */}
        <div className="pdp-gallery">
          <div className="pdp-thumbs">
            {images.map((img, i) => (
              <button
                key={i}
                className={`pdp-thumb ${i === selectedImage ? 'active' : ''}`}
                onClick={() => setSelectedImage(i)}
              >
                <img src={img} alt={`View ${i + 1}`} />
              </button>
            ))}
          </div>
          <div className="pdp-main-image">
            <img src={images[selectedImage]} alt={product.title} />
            {discount > 0 && <span className="pdp-discount-badge">-{discount}%</span>}
          </div>
        </div>

        {/* Product Info */}
        <div className="pdp-info">
          <div className="pdp-brand">{product.brand}</div>
          <h1 className="pdp-title">{product.title}</h1>

          {/* Rating */}
          <div className="pdp-rating-row">
            <StarRating rating={product.ratings || 0} />
            <span className="pdp-rating-value">{(product.ratings || 0).toFixed(1)}</span>
            <span className="pdp-num-reviews">{product.numReviews || 0} ratings</span>
          </div>

          <div className="pdp-divider" />

          {/* Price */}
          <div className="pdp-price-section">
            {discount > 0 && (
              <div className="pdp-original-price">
                M.R.P: <span>₹{product.originalPrice?.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="pdp-price">
              <span className="pdp-price-label">Price: </span>
              <span className="pdp-price-value">₹{product.price.toLocaleString('en-IN')}</span>
              {discount > 0 && <span className="pdp-savings">Save {discount}%</span>}
            </div>
            {product.isPrime && (
              <div className="pdp-prime-badge">
                <span>prime</span> FREE delivery
              </div>
            )}
          </div>

          <div className="pdp-divider" />

          {/* Stock */}
          <div className="pdp-stock">
            {product.stock > 10 ? (
              <span className="in-stock">✓ In Stock</span>
            ) : product.stock > 0 ? (
              <span className="low-stock">⚠ Only {product.stock} left in stock</span>
            ) : (
              <span className="out-stock">✗ Out of Stock</span>
            )}
          </div>

          {/* Quantity */}
          {product.stock > 0 && (
            <div className="pdp-quantity">
              <label>Quantity:</label>
              <select value={quantity} onChange={e => setQuantity(Number(e.target.value))}>
                {[...Array(Math.min(product.stock, 10))].map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pdp-actions">
            <button
              className="btn btn-primary btn-lg btn-full"
              onClick={handleAddToCart}
              disabled={product.stock === 0 || cartLoading}
            >
              <FiShoppingCart size={18} />
              {cartLoading ? 'Adding...' : 'Add to Cart'}
            </button>
            <button
              className="btn btn-orange btn-lg btn-full"
              onClick={handleBuyNow}
              disabled={product.stock === 0}
            >
              <FiZap size={18} />
              Buy Now
            </button>
          </div>

          {/* Wishlist & Share */}
          <div className="pdp-secondary-actions">
            <button className="secondary-action-btn" onClick={handleWishlist}>
              <FiHeart size={16} /> Add to Wish List
            </button>
            <button className="secondary-action-btn" onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }}>
              <FiShare2 size={16} /> Share
            </button>
          </div>
        </div>

        {/* Purchase Box */}
        <div className="pdp-purchase-box">
          <div className="purchase-price">₹{product.price.toLocaleString('en-IN')}</div>
          {product.isPrime && (
            <div className="purchase-delivery">
              <span className="purchase-prime">prime</span>
              <span>FREE delivery</span>
            </div>
          )}
          <div className="purchase-stock">
            {product.stock > 0 ? <span style={{ color: '#007600' }}>In Stock</span> : <span style={{ color: 'red' }}>Out of Stock</span>}
          </div>
          <div className="purchase-qty">
            <label>Qty:</label>
            <select value={quantity} onChange={e => setQuantity(Number(e.target.value))}>
              {[...Array(Math.min(product.stock || 1, 10))].map((_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
            </select>
          </div>
          <button className="btn btn-primary btn-full" onClick={handleAddToCart} disabled={product.stock === 0 || cartLoading}>
            Add to Cart
          </button>
          <button className="btn btn-orange btn-full" onClick={handleBuyNow} disabled={product.stock === 0}>
            Buy Now
          </button>
          <button className="purchase-wishlist-btn" onClick={handleWishlist}>
            <FiHeart size={14} /> Add to Wish List
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="pdp-tabs">
        <div className="tab-nav">
          {['description', 'reviews'].map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'description' ? 'Product Details' : `Customer Reviews (${product.reviews?.length || 0})`}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <div className="tab-content">
            <h3>About this product</h3>
            <p className="pdp-description">{product.description}</p>
            <div className="product-specs">
              <h4>Product Information</h4>
              <table>
                <tbody>
                  <tr><td>Brand</td><td>{product.brand}</td></tr>
                  <tr><td>Category</td><td>{product.category}</td></tr>
                  <tr><td>Stock</td><td>{product.stock} units</td></tr>
                  {product.tags?.length > 0 && <tr><td>Tags</td><td>{product.tags.join(', ')}</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="tab-content">
            <div className="reviews-summary">
              <div className="avg-rating">
                <span className="avg-num">{(product.ratings || 0).toFixed(1)}</span>
                <StarRating rating={product.ratings || 0} />
                <span className="total-reviews">{product.numReviews || 0} global ratings</span>
              </div>
            </div>

            {/* Review Form */}
            {user ? (
              <div className="review-form-box">
                <h4>Write a Review</h4>
                <form onSubmit={handleReviewSubmit}>
                  <div className="form-group">
                    <label>Your Rating</label>
                    <StarRating rating={reviewForm.rating} interactive onChange={r => setReviewForm(f => ({ ...f, rating: r }))} />
                  </div>
                  <div className="form-group">
                    <label>Your Review</label>
                    <textarea
                      rows={4}
                      value={reviewForm.comment}
                      onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))}
                      placeholder="Share your experience with this product..."
                      style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: 4, resize: 'vertical' }}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={submittingReview}>
                    {submittingReview ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="review-login-prompt">
                <p>Please <Link to="/login">sign in</Link> to write a review</p>
              </div>
            )}

            {/* Reviews List */}
            <div className="reviews-list">
              {product.reviews?.length === 0 ? (
                <p className="no-reviews">No reviews yet. Be the first to review!</p>
              ) : (
                product.reviews.map(r => (
                  <div key={r._id} className="review-item">
                    <div className="review-header">
                      <div className="review-avatar">{r.name[0]}</div>
                      <div>
                        <div className="review-author">{r.name}</div>
                        <StarRating rating={r.rating} />
                      </div>
                      <span className="review-date">{new Date(r.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="review-comment">{r.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
