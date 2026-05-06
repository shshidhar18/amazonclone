import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { FiSearch, FiShoppingCart, FiChevronDown, FiMenu, FiX, FiUser, FiPackage, FiHeart, FiLogOut } from 'react-icons/fi';
import './Navbar.css';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports', 'Toys', 'Beauty', 'Health', 'Grocery'];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const params = new URLSearchParams({ keyword: searchQuery });
    if (category !== 'All') params.append('category', category);
    navigate(`/products?${params.toString()}`);
    setSearchQuery('');
  };

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <header className="navbar">
      {/* Top Bar */}
      <div className="navbar-top">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <svg width="80" height="28" viewBox="0 0 80 28" fill="none">
            <text x="0" y="22" fontSize="22" fontWeight="800" fill="white" fontFamily="'Inter', sans-serif">amazon</text>
            <path d="M4 26 Q20 30 46 26" stroke="#f90" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          </svg>
          <span className="navbar-logo-clone">.clone</span>
        </Link>

        {/* Deliver To */}
        <div className="navbar-location">
          <span className="location-label">Deliver to</span>
          <span className="location-name">🇮🇳 India</span>
        </div>

        {/* Search Bar */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <select
            className="search-category"
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            <FiSearch size={20} />
          </button>
        </form>

        {/* Right Section */}
        <div className="navbar-right">
          {/* Account */}
          <div className="navbar-account" ref={dropdownRef}>
            <button
              className="account-btn"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <div>
                <span className="account-greeting">Hello, {user ? user.name.split(' ')[0] : 'Sign in'}</span>
                <span className="account-label">Account & Lists <FiChevronDown size={12} /></span>
              </div>
            </button>

            {showDropdown && (
              <div className="account-dropdown">
                {user ? (
                  <>
                    <div className="dropdown-header">
                      <div className="dropdown-avatar">{user.name[0].toUpperCase()}</div>
                      <div>
                        <div className="dropdown-name">{user.name}</div>
                        <div className="dropdown-email">{user.email}</div>
                      </div>
                    </div>
                    <div className="dropdown-divider" />
                    <Link to="/profile" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                      <FiUser /> Profile
                    </Link>
                    <Link to="/orders" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                      <FiPackage /> Orders
                    </Link>
                    <Link to="/wishlist" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                      <FiHeart /> Wishlist
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="dropdown-item dropdown-admin" onClick={() => setShowDropdown(false)}>
                        ⚙️ Admin Panel
                      </Link>
                    )}
                    <div className="dropdown-divider" />
                    <button className="dropdown-item dropdown-logout" onClick={handleLogout}>
                      <FiLogOut /> Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="dropdown-signin-btn" onClick={() => setShowDropdown(false)}>
                      Sign In
                    </Link>
                    <p className="dropdown-signup-text">
                      New customer? <Link to="/signup" onClick={() => setShowDropdown(false)}>Start here</Link>
                    </p>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Orders */}
          <Link to="/orders" className="navbar-orders">
            <span className="orders-label">Returns</span>
            <span className="orders-main">& Orders</span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="navbar-cart">
            <div className="cart-icon-wrapper">
              <FiShoppingCart size={28} />
              <span className="cart-count">{cart.totalItems || 0}</span>
            </div>
            <span className="cart-label">Cart</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Category Nav Bar */}
      <nav className="navbar-bottom">
        <button className="nav-all-btn"><FiMenu size={16} /> All</button>
        {CATEGORIES.slice(1, 8).map(cat => (
          <Link
            key={cat}
            to={`/products?category=${cat}`}
            className="nav-category-link"
          >
            {cat}
          </Link>
        ))}
        <Link to="/products?sort=newest" className="nav-category-link">New Arrivals</Link>
        <Link to="/products?sort=rating" className="nav-category-link nav-deal">Today's Deals</Link>
      </nav>

      {/* Mobile Search */}
      <form className="mobile-search" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
        <button type="submit"><FiSearch /></button>
      </form>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          {user ? (
            <>
              <div className="mobile-user-info">
                <div className="mobile-avatar">{user.name[0]}</div>
                <span>{user.name}</span>
              </div>
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>Profile</Link>
              <Link to="/orders" onClick={() => setMobileMenuOpen(false)}>Orders</Link>
              <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)}>Wishlist</Link>
              {user.role === 'admin' && <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>Admin Panel</Link>}
              <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
              <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>Create Account</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
