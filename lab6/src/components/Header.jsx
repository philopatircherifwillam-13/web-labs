import { Link, useLocation } from 'react-router';
import './Header.css';

export function Header({ cartCount, darkMode, onToggleTheme }) {
  const location = useLocation();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="header-brand">
          <span className="brand-badge" aria-hidden="true">⚡</span>
          <span>TechStore</span>
          <span className="brand-subtitle">CSE343 — Lab 6</span>
        </Link>

        <nav className="header-nav" aria-label="Main navigation">
          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link
            to="/checkout"
            className={`nav-link ${location.pathname === '/checkout' ? 'active' : ''}`}
          >
            <span>Checkout</span>
            <span className="cart-pill" data-testid="cart-count">{cartCount}</span>
          </Link>
          <button
            type="button"
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </nav>
      </div>
    </header>
  );
}
