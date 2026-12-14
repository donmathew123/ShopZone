import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { getPresentationImage, formatINR } from '../assets/images/presentationMedia';

function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + Number(entry.product.price || 0) * Number(entry.qty || 1),
    0
  );

  return (
    <div
      className="cart-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={onClose}
    >
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} color="var(--accent)" />
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Your Cart</h2>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X size={16} />
          </button>
        </div>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div className="state-box" style={{ border: 'none', padding: '48px 12px' }}>
              <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '6px' }}>
                Your cart is empty
              </p>
              <p style={{ fontSize: '0.88rem' }}>
                Click &ldquo;Add to Cart&rdquo; on any product to view it here.
              </p>
            </div>
          ) : (
            items.map(({ product, qty }) => {
              const maxStock = Number(product.stock) || 99;
              return (
                <div key={product.id} className="cart-item">
                  <img
                    src={getPresentationImage(product)}
                    alt={product.name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <p className="cart-item-title">{product.name}</p>
                    <p className="cart-item-price">
                      {formatINR(Number(product.price) * qty)}
                    </p>
                    <div className="cart-item-controls">
                      <div className="qty-control" style={{ height: '30px' }}>
                        <button
                          type="button"
                          style={{ width: '28px', height: '28px', fontSize: '0.85rem' }}
                          onClick={() => onUpdateQty(product.id, qty - 1)}
                          aria-label="Decrease item quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ minWidth: '28px', fontSize: '0.85rem' }}>{qty}</span>
                        <button
                          type="button"
                          style={{ width: '28px', height: '28px', fontSize: '0.85rem' }}
                          disabled={qty >= maxStock}
                          onClick={() => onUpdateQty(product.id, qty + 1)}
                          aria-label="Increase item quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-subtotal-row">
              <span>Subtotal</span>
              <strong>{formatINR(subtotal)}</strong>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onClearCart}
              >
                Clear
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                onClick={() => {
                  alert(`Order preview subtotal: ${formatINR(subtotal)}`);
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;