
const express = require('express');
const cors = require('cors');

// Imports the PostgreSQL connection pool
const pool = require('./config/db');

// Creates an Express application
const app = express();

// Defines the server port
const PORT = 5000;

// Allows requests from the React frontend
app.use(cors());

// Parses incoming JSON data
app.use(express.json());


// GET API to check whether the backend is working
app.get('/', (req, res) => {
    res.send("Welcome to ShopZone Backend");
});


// CREATE PRODUCT
// POST API to add a new product
app.post('/products', async (req, res) => {

    const { name, price, category, stock } = req.body;

    try {

        // Inserts product details into PostgreSQL
        const result = await pool.query(
            `INSERT INTO products (name, price, category, stock)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [name, price, category, stock]
        );

        res.status(201).json({
            message: "Product added successfully",
            product: result.rows[0]
        });

    } catch (error) {

        res.status(500).json({
            message: "Error adding product",
            error: error.message
        });

    }
});


// READ ALL PRODUCTS
// GET API to fetch all products
app.get('/products', async (req, res) => {

    try {

        // Fetches all products from PostgreSQL
        const result = await pool.query(
            'SELECT * FROM products ORDER BY id'
        );

        res.status(200).json(result.rows);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        });

    }
});


// READ PRODUCT BY ID
// GET API to fetch a particular product
app.get('/products/:id', async (req, res) => {

    const { id } = req.params;

    try {

        // Fetches a product using its ID
        const result = await pool.query(
            'SELECT * FROM products WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(result.rows[0]);

    } catch (error) {

        res.status(500).json({
            message: "Error fetching product",
            error: error.message
        });

    }
});


// UPDATE PRODUCT
// PUT API to update an existing product
app.put('/products/:id', async (req, res) => {

    const { id } = req.params;
    const { name, price, category, stock } = req.body;

    try {

        // Updates product details using its ID
        const result = await pool.query(
            `UPDATE products
             SET name = $1, price = $2, category = $3, stock = $4
             WHERE id = $5
             RETURNING *`,
            [name, price, category, stock, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product: result.rows[0]
        });

    } catch (error) {

        res.status(500).json({
            message: "Error updating product",
            error: error.message
        });

    }
});


// DELETE PRODUCT
// DELETE API to remove a product
app.delete('/products/:id', async (req, res) => {

    const { id } = req.params;

    try {

        // Deletes a product using its ID
        const result = await pool.query(
            'DELETE FROM products WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product: result.rows[0]
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting product",
            error: error.message
        });

    }
});


// Tests the PostgreSQL database connection
pool.connect()
    .then(client => {
        console.log("PostgreSQL connected successfully");
        client.release();
    })
    .catch(error => {
        console.log("Database connection failed:", error.message);
    });


// Starts the Express server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
