import ProductCard from './ProductCard';

function ProductGrid({
  products,
  loading,
  error,
  onAddToCart,
  emptyMessage = 'No products available.',
}) {
  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error" role="alert">
        {error}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="state-box">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;