import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import { getPresentationImage, formatINR } from '../assets/images/presentationMedia';

function ProductCard({ product, onAddToCart }) {
  const stockQty = Number(product.stock) || 0;
  const isOutOfStock = stockQty <= 0;
  const isLowStock = stockQty > 0 && stockQty <= 5;

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-img-box">
        <img
          src={getPresentationImage(product)}
          alt={product.name}
          loading="lazy"
        />
        <span className="product-cat-tag">{product.category || 'General'}</span>
      </Link>

      <div className="product-card-body">
        <Link to={`/products/${product.id}`} className="product-card-title">
          {product.name}
        </Link>

        <div className="product-card-meta">
          <span className="product-price">{formatINR(product.price)}</span>

          {isOutOfStock ? (
            <span className="stock-pill stock-out">Out of Stock</span>
          ) : isLowStock ? (
            <span className="stock-pill stock-low">{stockQty} left</span>
          ) : (
            <span className="stock-pill stock-in">In Stock ({stockQty})</span>
          )}
        </div>

        <div className="product-card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={isOutOfStock}
            onClick={() => onAddToCart(product, 1)}
          >
            <ShoppingCart size={15} />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>

          <Link
            to={`/products/${product.id}`}
            className="btn btn-outline btn-sm"
            aria-label={`View ${product.name}`}
          >
            <Eye size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;