import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { toggleWishlist } from '../../utils/api';
import toast from 'react-hot-toast';
import './ProductCard.css';

const StarRating = ({ rating, numReviews }) => {
  const stars = Math.round(rating * 2) / 2;
  return (
    <div className="product-rating">
      <div className="stars-row">
        {[1, 2, 3, 4, 5].map(i => (
          <FiStar
            key={i}
            size={12}
            fill={i <= stars ? '#f90' : 'none'}
            stroke={i <= stars ? '#f90' : '#ccc'}
          />
        ))}
      </div>
      {numReviews > 0 && <span className="num-reviews">({numReviews})</span>}
    </div>
  );
};

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : product.discount || 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product._id, 1);
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { toast.error('Please login first'); return; }
    try {
      const { data } = await toggleWishlist(product._id);
      toast.success(data.message);
    } catch {
      toast.error('Failed to update wishlist');
    }
  };

  return (
    <Link to={`/products/${product._id}`} className="product-card">
      <div className="product-card-image">
        <img
          src={product.images?.[0] || `https://picsum.photos/seed/${product._id}/300/300`}
          alt={product.title}
          loading="lazy"
        />
        {discount > 0 && <span className="product-discount-badge">-{discount}%</span>}
        {product.isPrime && <span className="prime-badge">prime</span>}
        <button className="wishlist-btn" onClick={handleWishlist} title="Add to wishlist">
          <FiHeart size={16} />
        </button>
      </div>

      <div className="product-card-body">
        <p className="product-title">{product.title}</p>

        <StarRating rating={product.ratings || 0} numReviews={product.numReviews || 0} />

        <div className="product-price-section">
          <span className="product-price">₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice > product.price && (
            <span className="product-original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
          )}
        </div>

        {product.stock === 0 ? (
          <span className="out-of-stock">Out of Stock</span>
        ) : (
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            <FiShoppingCart size={14} />
            Add to Cart
          </button>
        )}
      </div>
    </Link>
  );
}
