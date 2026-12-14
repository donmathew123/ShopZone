import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { getProductById } from '../services/productService';
import {
  getPresentationImage,
  getPresentationDescription,
  formatINR,
} from '../assets/images/presentationMedia';

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadProduct() {
      try {
        setLoading(true);
        setError('');
        setQuantity(1);
        const data = await getProductById(id);
        if (active) {
          setProduct(data);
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

    loadProduct();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container section">
        <div className="state-box">
          <div className="spinner" />
          <p>Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container section">
        <div className="alert alert-error">{error || 'Product not found.'}</div>
        <Link to="/products" className="btn btn-outline">
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </div>
    );
  }

  const stockQty = Number(product.stock) || 0;
  const isOutOfStock = stockQty <= 0;

  const decreaseQty = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const increaseQty = () => {
    setQuantity((prev) => (prev < stockQty ? prev + 1 : prev));
  };

  return (
    <div className="container section">
      <div style={{ marginBottom: '18px' }}>
        <Link to="/products" className="btn btn-outline btn-sm">
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </div>

      <div className="details-card">
        <div>
          <img
            src={getPresentationImage(product)}
            alt={product.name}
            className="details-img"
          />
        </div>

        <div>
          <span className="product-cat-tag" style={{ position: 'static', display: 'inline-block', marginBottom: '10px' }}>
            {product.category || 'General'}
          </span>

          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, lineHeight: 1.2 }}>
            {product.name}
          </h1>

          <p className="details-price">{formatINR(product.price)}</p>

          <div>
            {isOutOfStock ? (
              <span className="stock-pill stock-out">Out of Stock</span>
            ) : (
              <span className="stock-pill stock-in">
                In Stock ({stockQty} available)
              </span>
            )}
          </div>

          <p className="details-desc">{getPresentationDescription(product)}</p>

          <div className="qty-row">
            <div className="qty-control" aria-label="Quantity selector">
              <button
                type="button"
                onClick={decreaseQty}
                disabled={isOutOfStock || quantity <= 1}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span>{isOutOfStock ? 0 : quantity}</span>
              <button
                type="button"
                onClick={increaseQty}
                disabled={isOutOfStock || quantity >= stockQty}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              disabled={isOutOfStock}
              onClick={() => onAddToCart(product, quantity)}
            >
              <ShoppingCart size={17} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;