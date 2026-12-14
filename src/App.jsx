import { useState, useRef } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import AdminProducts from './pages/AdminProducts';
import './App.css';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState('');
  const timerRef = useRef(null);

  function showToast(message) {
    setToast(message);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setToast('');
    }, 2600);
  }

  function handleAddToCart(product, qty = 1) {
    if (!product) return;

    const addQty = Math.max(1, Number(qty) || 1);
    const rawStock = Number(product.stock);
    const maxStock = Number.isFinite(rawStock) && rawStock > 0 ? rawStock : addQty;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => String(entry.product.id) === String(product.id)
      );

      if (existingIndex === -1) {
        return [...prev, { product, qty: Math.min(addQty, maxStock) }];
      }

      return prev.map((entry, idx) =>
        idx === existingIndex
          ? { ...entry, qty: Math.min(entry.qty + addQty, maxStock) }
          : entry
      );
    });

    showToast(`Added ${addQty} × "${product.name}" to cart.`);
  }

  function handleUpdateQty(productId, nextQty) {
    if (nextQty <= 0) {
      handleRemoveItem(productId);
      return;
    }

    setCartItems((prev) =>
      prev.map((entry) => {
        if (String(entry.product.id) !== String(productId)) return entry;
        const rawStock = Number(entry.product.stock);
        const maxStock =
          Number.isFinite(rawStock) && rawStock > 0 ? rawStock : nextQty;
        return { ...entry, qty: Math.min(nextQty, maxStock) };
      })
    );
  }

  function handleRemoveItem(productId) {
    setCartItems((prev) =>
      prev.filter((entry) => String(entry.product.id) !== String(productId))
    );
  }

  function handleClearCart() {
    setCartItems([]);
  }

  const totalCartCount = cartItems.reduce(
    (sum, entry) => sum + (Number(entry.qty) || 0),
    0
  );

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar
          cartCount={totalCartCount}
          onCartClick={() => setIsCartOpen(true)}
        />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
            <Route
              path="/products"
              element={<Products onAddToCart={handleAddToCart} />}
            />
            <Route
              path="/products/:id"
              element={<ProductDetails onAddToCart={handleAddToCart} />}
            />
            <Route path="/admin/products" element={<AdminProducts />} />
          </Routes>
        </main>

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        {toast && (
          <div className="toast" role="status">
            {toast}
          </div>
        )}

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;