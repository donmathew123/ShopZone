import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllProducts } from '../services/productService';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';

function Products({ onAddToCart }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All'
  );
  const [sortOrder, setSortOrder] = useState('default');

  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
    setSelectedCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      try {
        setLoading(true);
        setError('');
        const data = await getAllProducts();
        if (active) {
          setProducts(data);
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

    fetchProducts();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(
      products.map((item) => item.category).filter((cat) => Boolean(cat))
    );
    return ['All', ...Array.from(unique)];
  }, [products]);

  const visibleProducts = useMemo(() => {
    let items = [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      items = items.filter((p) => p.name?.toLowerCase().includes(q));
    }

    if (selectedCategory !== 'All') {
      items = items.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (sortOrder === 'low-to-high') {
      items.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortOrder === 'high-to-low') {
      items.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return items;
  }, [products, searchQuery, selectedCategory, sortOrder]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortOrder('default');
    setSearchParams({});
  };

  return (
    <div className="container section">
      <div className="section-header">
        <div>
          <h1 className="section-title">Products</h1>
          <p className="section-subtitle">
            Showing {visibleProducts.length} of {products.length} products
          </p>
        </div>
      </div>

      <div className="catalog-layout">
        <Sidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          onResetFilters={handleResetFilters}
        />

        <div>
          <div className="catalog-toolbar">
            <input
              type="text"
              className="form-control"
              style={{ maxWidth: '380px' }}
              placeholder="Search products by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products by name"
            />
            <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Category: <strong>{selectedCategory}</strong>
            </span>
          </div>

          <ProductGrid
            products={visibleProducts}
            loading={loading}
            error={error}
            onAddToCart={onAddToCart}
            emptyMessage="No matching products found."
          />
        </div>
      </div>
    </div>
  );
}

export default Products;