import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFeaturedProducts, getProducts } from '../utils/api';
import ProductCard from '../components/common/ProductCard';
import './HomePage.css';

const CATEGORIES = [
  { name: 'Electronics', icon: '💻', color: '#232f3e' },
  { name: 'Clothing', icon: '👗', color: '#c45500' },
  { name: 'Books', icon: '📚', color: '#37475a' },
  { name: 'Home & Kitchen', icon: '🏠', color: '#5a6b47' },
  { name: 'Sports', icon: '⚽', color: '#1a3f6f' },
  { name: 'Beauty', icon: '💄', color: '#8b3a8b' },
  { name: 'Toys', icon: '🧸', color: '#c47a00' },
  { name: 'Health', icon: '💊', color: '#2a7a2a' },
];

const HERO_SLIDES = [
  {
    title: 'Mega Electronics Sale',
    subtitle: 'Up to 70% off on laptops, phones & more',
    cta: 'Shop Electronics',
    link: '/products?category=Electronics',
    bg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    emoji: '💻🎮📱'
  },
  {
    title: "Fashion Week Deals",
    subtitle: 'Trending styles starting ₹299',
    cta: 'Shop Fashion',
    link: '/products?category=Clothing',
    bg: 'linear-gradient(135deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%)',
    emoji: '👗👠💍'
  },
  {
    title: 'Home Makeover Sale',
    subtitle: 'Transform your space today',
    cta: 'Shop Home',
    link: '/products?category=Home+%26+Kitchen',
    bg: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',
    emoji: '🏠🛋️🌿'
  },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featuredRes, newRes, topRes] = await Promise.all([
          getFeaturedProducts(),
          getProducts({ sort: 'newest', limit: 8 }),
          getProducts({ sort: 'rating', limit: 8 }),
        ]);
        setFeatured(featuredRes.data.products);
        setNewArrivals(newRes.data.products);
        setTopRated(topRes.data.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide(p => (p + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="homepage">
      {/* Hero Slider */}
      <div className="hero-slider">
        {HERO_SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`hero-slide ${i === currentSlide ? 'active' : ''}`}
            style={{ background: slide.bg }}
          >
            <div className="hero-content">
              <div className="hero-emoji">{slide.emoji}</div>
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              <Link to={slide.link} className="hero-cta">{slide.cta} →</Link>
            </div>
          </div>
        ))}
        <div className="hero-dots">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(i)}
            />
          ))}
        </div>
      </div>

      <div className="homepage-content">
        {/* Category Grid */}
        <section className="section">
          <h2 className="section-title">Shop by Category</h2>
          <div className="category-grid">
            {CATEGORIES.map(cat => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="category-card"
                style={{ '--cat-color': cat.color }}
              >
                <span className="category-icon">{cat.icon}</span>
                <span className="category-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">⭐ Featured Products</h2>
            <Link to="/products" className="see-all-link">See all →</Link>
          </div>
          {loading ? (
            <div className="product-grid">
              {[...Array(4)].map((_, i) => <div key={i} className="product-skeleton" />)}
            </div>
          ) : featured.length > 0 ? (
            <div className="product-grid">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          ) : (
            <div className="no-products-msg">
              <p>No featured products yet. Add some from the admin panel!</p>
              <Link to="/products" className="btn btn-primary" style={{marginTop: 12}}>Browse All Products</Link>
            </div>
          )}
        </section>

        {/* Banner */}
        <div className="promo-banner">
          <div className="promo-content">
            <h3>🚀 Free Delivery on orders above ₹499</h3>
            <p>Shop more, save more on shipping</p>
            <Link to="/products" className="promo-cta">Start Shopping</Link>
          </div>
        </div>

        {/* Top Rated */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">🏆 Top Rated</h2>
            <Link to="/products?sort=rating" className="see-all-link">See all →</Link>
          </div>
          {loading ? (
            <div className="product-grid">
              {[...Array(4)].map((_, i) => <div key={i} className="product-skeleton" />)}
            </div>
          ) : (
            <div className="product-grid">
              {topRated.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </section>

        {/* New Arrivals */}
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">🆕 New Arrivals</h2>
            <Link to="/products?sort=newest" className="see-all-link">See all →</Link>
          </div>
          {loading ? (
            <div className="product-grid">
              {[...Array(4)].map((_, i) => <div key={i} className="product-skeleton" />)}
            </div>
          ) : (
            <div className="product-grid">
              {newArrivals.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
