import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="nf-page">
      <div className="nf-container">
        <div className="nf-logo">amazon</div>
        <div className="nf-code">404</div>
        <h1>Oops! Page not found.</h1>
        <p>We're sorry, we couldn't find that page. It may have been moved or deleted.</p>
        <div className="nf-actions">
          <Link to="/" className="nf-home-btn">Go to Amazon Home</Link>
          <Link to="/products" className="nf-browse-btn">Browse Products</Link>
        </div>
        <div className="nf-box">
          <div className="nf-box-icon">📦</div>
          <p>Looking for something? Try searching or visiting the homepage.</p>
        </div>
      </div>
    </div>
  );
}
