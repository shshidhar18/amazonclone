import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AuthPages.css';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Link to="/" className="auth-logo">
        <svg width="100" height="32" viewBox="0 0 100 32">
          <text x="0" y="26" fontSize="26" fontWeight="800" fill="#131921" fontFamily="'Inter', sans-serif">amazon</text>
          <path d="M4 30 Q26 36 56 30" stroke="#f90" strokeWidth="3" fill="none" strokeLinecap="round"/>
        </svg>
      </Link>

      <div className="auth-card">
        <h1 className="auth-title">Sign In</h1>

        {error && <div className="auth-error"><strong>Error:</strong> {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary btn-full auth-submit-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="auth-terms">
          By continuing, you agree to Amazon Clone's <a href="#">Conditions of Use</a> and <a href="#">Privacy Notice</a>.
        </p>

        <div className="auth-divider"><span>New to Amazon Clone?</span></div>

        <Link to="/signup" className="btn btn-secondary btn-full auth-create-btn">
          Create your Amazon Clone account
        </Link>
      </div>
    </div>
  );
}

export default LoginPage;
