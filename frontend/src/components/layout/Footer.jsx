import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <button className="footer-top-btn" onClick={scrollToTop}>Back to top</button>

      <div className="footer-middle">
        <div className="footer-col">
          <h4>Get to Know Us</h4>
          <Link to="/">About Us</Link>
          <Link to="/">Careers</Link>
          <Link to="/">Press Releases</Link>
          <Link to="/">Amazon Science</Link>
        </div>
        <div className="footer-col">
          <h4>Connect with Us</h4>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
        </div>
        <div className="footer-col">
          <h4>Make Money with Us</h4>
          <Link to="/">Sell on Amazon</Link>
          <Link to="/">Sell under Amazon Accelerator</Link>
          <Link to="/">Advertise Your Products</Link>
        </div>
        <div className="footer-col">
          <h4>Let Us Help You</h4>
          <Link to="/">COVID-19 and Amazon</Link>
          <Link to="/orders">Your Orders</Link>
          <Link to="/">Shipping Rates & Policies</Link>
          <Link to="/">Returns & Replacements</Link>
          <Link to="/cart">Manage Your Cart</Link>
          <Link to="/">Help</Link>
        </div>
      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <div className="footer-logo">
          <svg width="70" height="24" viewBox="0 0 70 24" fill="none">
            <text x="0" y="20" fontSize="20" fontWeight="800" fill="white" fontFamily="'Inter', sans-serif">amazon</text>
            <path d="M4 22 Q18 26 42 22" stroke="#f90" strokeWidth="2" fill="none" strokeLinecap="round"/>
          </svg>
          <span style={{ color: '#f90', fontSize: '11px' }}>.clone</span>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Amazon Clone — Built with ❤️ using React + Node.js + MongoDB
        </p>
        <p className="footer-disclaimer">
          This is a hackathon project. Not affiliated with Amazon.com, Inc.
        </p>
      </div>
    </footer>
  );
}
