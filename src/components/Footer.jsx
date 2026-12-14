import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand-link" style={{ marginBottom: '12px' }}>
            <span className="brand-icon">
              <ShoppingBag size={19} />
            </span>
            Shop<span>Zone</span>
          </Link>
          <p style={{ fontSize: '0.88rem', lineHeight: 1.65 }}>
            ShopZone brings everyday essentials, electronics, and lifestyle picks together
            in one clean storefront.
          </p>
        </div>

        <div>
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/admin/products">Admin Products</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Shop Categories</h4>
          <ul className="footer-links">
            <li>
              <Link to="/products?category=Electronics">Electronics</Link>
            </li>
            <li>
              <Link to="/products?category=Fashion">Fashion</Link>
            </li>
            <li>
              <Link to="/products?category=Home">Home</Link>
            </li>
            <li>
              <Link to="/products?category=Accessories">Accessories</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Contact & Support</h4>
          <ul className="footer-links">
            <li>Email: support@shopzone.local</li>
            <li>Hours: Mon–Sat, 9 AM – 7 PM</li>
            <li>Easy Returns & Support</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        © {new Date().getFullYear()} ShopZone. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;