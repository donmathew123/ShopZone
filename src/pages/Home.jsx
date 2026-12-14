import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Laptop,
  Smartphone,
  Shirt,
  Home as HomeIcon,
  Watch,
  Tag,
} from 'lucide-react';
import { getAllProducts } from '../services/productService';
import ProductGrid from '../components/ProductGrid';

const CATEGORY_ITEMS = [
  { label: 'Electronics', Icon: Laptop },
  { label: 'Mobiles', Icon: Smartphone },
  { label: 'Fashion', Icon: Shirt },
  { label: 'Home', Icon: HomeIcon },
  { label: 'Accessories', Icon: Watch },
];

function Home({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    async function loadHomeData() {
      try {
        setLoading(true);
        setError('');
        const list = await getAllProducts();
        if (active) {
          setProducts(list);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadHomeData();
    return () => {
      active = false;
    };
  }, []);

  const featuredProducts = products.slice(0, 4);
  const trendingProducts =
    products.length > 4 ? products.slice(4, 8) : [...products].reverse().slice(0, 4);

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-pill">New Arrivals • Live Storefront</span>
            <h1 className="hero-title">
              Shop Smart Every Day with <span>ShopZone</span>
            </h1>
            <p className="hero-text">
              Explore quality products across categories with real-time stock visibility,
              fast browsing, and straightforward checkout.
            </p>
            <div className="hero-cta">
              <Link to="/products" className="btn btn-primary">
                Browse Products <ArrowRight size={17} />
              </Link>
              <Link
                to="/admin/products"
                className="btn btn-outline"
                style={{
                  backgroundColor: 'transparent',
                  color: '#ffffff',
                  borderColor: '#475569',
                }}
              >
                Manage Products
              </Link>
            </div>
          </div>

          <div className="hero-banner-card">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=80"
              alt="ShopZone seasonal collection showcase"
            />
            <p className="hero-banner-caption">
              Curated picks from your live product catalog
            </p>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-subtitle">Jump straight into a product category</p>
            </div>
          </div>

          <div className="category-grid">
            {CATEGORY_ITEMS.map(({ label, Icon }) => (
              <div
                key={label}
                className="category-tile"
                role="button"
                tabIndex={0}
                onClick={() =>
                  navigate(`/products?category=${encodeURIComponent(label)}`)
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    navigate(`/products?category=${encodeURIComponent(label)}`);
                  }
                }}
              >
                <div className="category-icon-wrap">
                  <Icon size={22} />
                </div>
                <h3>{label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-tight">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle">Handpicked items from your catalog</p>
            </div>
            <Link to="/products" className="btn btn-outline btn-sm">
              View All <ArrowRight size={15} />
            </Link>
          </div>

          <ProductGrid
            products={featuredProducts}
            loading={loading}
            error={error}
            onAddToCart={onAddToCart}
            emptyMessage="No products in the database yet. Add items on the Admin page."
          />
        </div>
      </section>

      {/* Special Offers & Promotions */}
      <section className="container">
        <div className="promo-box">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.82rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                marginBottom: '6px',
              }}
            >
              <Tag size={15} /> Special Offer
            </div>
            <h2>Save More on Your Next ShopZone Order</h2>
            <p>
              Check out our latest catalog listings and stock updates—new items added in
              Admin appear immediately across the storefront.
            </p>
          </div>
          <Link to="/products" className="btn btn-dark">
            Explore Catalog
          </Link>
        </div>
      </section>

      {/* Trending Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Trending Products</h2>
              <p className="section-subtitle">Popular items available right now</p>
            </div>
            <Link to="/products" className="btn btn-outline btn-sm">
              All Products <ArrowRight size={15} />
            </Link>
          </div>

          <ProductGrid
            products={trendingProducts}
            loading={loading}
            error={error}
            onAddToCart={onAddToCart}
            emptyMessage="No trending products available right now."
          />
        </div>
      </section>
    </div>
  );
}

export default Home;