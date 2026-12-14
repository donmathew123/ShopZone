const API_URL = 'http://localhost:5000/products';

// Parse response safely and throw clear messages on HTTP errors
async function handleResponse(response, defaultError) {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      payload?.message ||
      payload?.error ||
      `${defaultError} (Status ${response.status})`;
    throw new Error(message);
  }

  return payload;
}

// GET /products - Fetch all products from PostgreSQL via Express
export async function getAllProducts() {
  try {
    const response = await fetch(API_URL);
    const data = await handleResponse(response, 'Failed to fetch products');

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.products)) return data.products;
    if (Array.isArray(data?.data)) return data.data;
    return [];
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error(
        'Unable to reach backend at http://localhost:5000/products. Make sure your Express server is running.'
      );
    }
    throw error;
  }
}

// GET /products/:id - Fetch a single product by ID
export async function getProductById(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const data = await handleResponse(response, `Failed to load product ${id}`);

    if (data?.product) return data.product;
    if (data?.data) return data.data;
    return data;
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error('Unable to reach backend server at http://localhost:5000.');
    }
    throw error;
  }
}

// POST /products - Add a new product
export async function addProduct(product) {
  const body = {
    name: product.name.trim(),
    price: Number(product.price),
    category: product.category.trim(),
    stock: Number(product.stock),
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    return await handleResponse(response, 'Failed to add product');
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error('Unable to reach backend server at http://localhost:5000.');
    }
    throw error;
  }
}

// PUT /products/:id - Update an existing product
export async function updateProduct(id, product) {
  const body = {
    name: product.name.trim(),
    price: Number(product.price),
    category: product.category.trim(),
    stock: Number(product.stock),
  };

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    return await handleResponse(response, `Failed to update product ${id}`);
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error('Unable to reach backend server at http://localhost:5000.');
    }
    throw error;
  }
}

// DELETE /products/:id - Delete a product
export async function deleteProduct(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    return await handleResponse(response, `Failed to delete product ${id}`);
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error('Unable to reach backend server at http://localhost:5000.');
    }
    throw error;
  }
}