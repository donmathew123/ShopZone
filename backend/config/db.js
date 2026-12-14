
const { Pool } = require('pg');
require('dotenv').config();

// Creates a connection pool for PostgreSQL
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

// Exports the pool for database queries
module.exports = pool;
