import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from '../services/productService';
import { formatINR } from '../assets/images/presentationMedia';

const EMPTY_FORM = {
  name: '',
  price: '',
  category: '',
  stock: '',
};

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);

  const [errorBanner, setErrorBanner] = useState('');
  const [successBanner, setSuccessBanner] = useState('');

  async function loadInventory() {
    try {
      setLoading(true);
      setErrorBanner('');
      const data = await getAllProducts();
      setProducts(data);
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInventory();
  }, []);

  function validate() {
    const nextErrors = {};

    if (!formValues.name.trim()) {
      nextErrors.name = 'Product name is required.';
    }

    const priceNum = Number(formValues.price);
    if (formValues.price === '' || Number.isNaN(priceNum) || priceNum <= 0) {
      nextErrors.price = 'Price must be a number greater than 0.';
    }

    if (!formValues.category.trim()) {
      nextErrors.category = 'Category is required.';
    }

    const stockNum = Number(formValues.stock);
    if (
      formValues.stock === '' ||
      Number.isNaN(stockNum) ||
      !Number.isInteger(stockNum) ||
      stockNum < 0
    ) {
      nextErrors.stock = 'Stock must be a whole number (0 or more).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function handleStartEdit(product) {
    setEditingId(product.id);
    setFormValues({
      name: product.name ?? '',
      price: product.price ?? '',
      category: product.category ?? '',
      stock: product.stock ?? '',
    });
    setErrors({});
    setSuccessBanner('');
    setErrorBanner('');
  }

  function handleCancelEdit() {
    setEditingId(null);
    setFormValues(EMPTY_FORM);
    setErrors({});
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSuccessBanner('');
    setErrorBanner('');

    if (!validate()) return;

    try {
      setSaving(true);
      if (editingId !== null) {
        await updateProduct(editingId, formValues);
        setSuccessBanner(`Product #${editingId} updated.`);
      } else {
        await addProduct(formValues);
        setSuccessBanner('Product added to database.');
      }

      setEditingId(null);
      setFormValues(EMPTY_FORM);
      await loadInventory();
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product) {
    const confirmed = window.confirm(
      `Delete "${product.name}" (ID: ${product.id})?`
    );
    if (!confirmed) return;

    try {
      setSuccessBanner('');
      setErrorBanner('');
      await deleteProduct(product.id);
      if (editingId === product.id) {
        handleCancelEdit();
      }
      setSuccessBanner(`Deleted "${product.name}".`);
      await loadInventory();
    } catch (err) {
      setErrorBanner(err.message);
    }
  }

  return (
    <div className="container section">
      <div className="section-header">
        <div>
          <h1 className="section-title">Admin Product Management</h1>
          <p className="section-subtitle">
            Create, update, and delete products stored in PostgreSQL
          </p>
        </div>
      </div>

      {errorBanner && (
        <div className="alert alert-error" role="alert">
          {errorBanner}
        </div>
      )}
      {successBanner && (
        <div className="alert alert-success" role="status">
          {successBanner}
        </div>
      )}

      <div className="admin-grid">
        <div className="panel-card">
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '16px' }}>
            {editingId !== null ? `Edit Product #${editingId}` : 'Add Product'}
          </h2>

          <form onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label htmlFor="product-name">Product Name</label>
              <input
                id="product-name"
                name="name"
                type="text"
                className="form-control"
                placeholder="e.g., Mechanical Keyboard"
                value={formValues.name}
                onChange={handleChange}
              />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>

            <div className="field-group">
              <label htmlFor="product-price">Price (₹)</label>
              <input
                id="product-price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                className="form-control"
                placeholder="e.g., 2999"
                value={formValues.price}
                onChange={handleChange}
              />
              {errors.price && <p className="field-error">{errors.price}</p>}
            </div>

            <div className="field-group">
              <label htmlFor="product-category">Category</label>
              <input
                id="product-category"
                name="category"
                type="text"
                className="form-control"
                placeholder="e.g., Electronics"
                value={formValues.category}
                onChange={handleChange}
              />
              {errors.category && <p className="field-error">{errors.category}</p>}
            </div>

            <div className="field-group">
              <label htmlFor="product-stock">Stock</label>
              <input
                id="product-stock"
                name="stock"
                type="number"
                step="1"
                min="0"
                className="form-control"
                placeholder="e.g., 15"
                value={formValues.stock}
                onChange={handleChange}
              />
              {errors.stock && <p className="field-error">{errors.stock}</p>}
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '18px' }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
                style={{ flex: 1 }}
              >
                <Plus size={17} />
                {editingId !== null
                  ? saving
                    ? 'Updating...'
                    : 'Update Product'
                  : saving
                  ? 'Adding...'
                  : 'Add Product'}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleCancelEdit}
                >
                  <X size={17} /> Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="panel-card">
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '16px' }}>
            Products Table ({products.length})
          </h2>

          {loading ? (
            <div className="state-box">
              <div className="spinner" />
              <p>Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="state-box">
              <p>No products found in PostgreSQL.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>#{product.id}</td>
                      <td style={{ fontWeight: 600 }}>{product.name}</td>
                      <td>{product.category}</td>
                      <td style={{ fontWeight: 700 }}>{formatINR(product.price)}</td>
                      <td>{product.stock}</td>
                      <td>
                        <div className="row-actions">
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => handleStartEdit(product)}
                          >
                            <Pencil size={14} /> Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(product)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminProducts;