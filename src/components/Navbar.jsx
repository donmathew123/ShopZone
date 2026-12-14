import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, ShoppingCart } from 'lucide-react';
import SearchBar from './SearchBar';

function Navbar({ cartCount, onCartClick }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-link">
          <span className="brand-icon">
            <ShoppingBag size={20} />
          </span>
          Shop<span>Zone</span>
        </Link>

        <SearchBar />

        <nav className="nav-menu" aria-label="Main Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            Products
          </NavLink>
          <NavLink
            to="/admin/products"
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            Admin
          </NavLink>

          <button type="button" className="cart-btn" onClick={onCartClick}>
            <ShoppingCart size={17} />
            <span>Cart</span>
            <span className="cart-badge">{cartCount}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;