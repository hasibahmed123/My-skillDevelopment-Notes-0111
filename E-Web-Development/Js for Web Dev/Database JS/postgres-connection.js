// postgres-connection.js
// ---------------------------------------------------------------
// PostgreSQL connection and basic CRUD using the 'pg' npm package.
// Prerequisites (run once in the terminal):
//   cd "C:\Users\Hasib\OneDrive\Desktop\Js for Web Dev\Database JS"
//   npm init -y (if not already)
//   npm install pg
//
// This file demonstrates:
//   1. Creating a Pool (connection pool) with pg.
//   2. Connecting with authentication credentials (host, port, user, password, database)
//   3. Running SELECT, INSERT, UPDATE, DELETE queries via parameterised text.
//   4. Proper error handling, client release, and pool shutdown.
// ---------------------------------------------------------------

// Import the pg module
const { Pool } = require('pg');

// Configuration object – adjust to your PostgreSQL setup
const postgresConfig = {
  // If you are using Docker or a local install, host is usually 'localhost'
  host: 'localhost',
  // Default PostgreSQL port; change if you customised it
  port: 5432,
  // DB user
  user: 'postgres',
  // DB password (empty string if no password)
  password: 'password',
  // Name of the database you want to connect to
  database: 'mydb',
  // Optional: ssl: false if you are not using SSL; omit for default behaviour
};

// Create a connection pool – pg's Pool manages connection lifetimes
const pool = new Pool(postgresConfig);

// Helper function that wraps a query in a Promise
function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    pool.query(sql, params, (error, result) => {
      if (error) {
        return reject(error);
      }
      resolve(result);
    });
  });
}

// ---------------------------------------------------------------------------
// Example CRUD operations (commented out – uncomment to test)
// ---------------------------------------------------------------------------

// 1️⃣ Create a table (run once)
// const createTableQuery = `
//   CREATE TABLE IF NOT EXISTS users (
//     id SERIAL PRIMARY KEY,
//     name VARCHAR(100) NOT NULL,
//     email VARCHAR(100) UNIQUE,
//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//   );
// `;
// runQuery(createTableQuery)
//   .then(() => console.log('Table "users" ensured.'))
//   .catch(err => console.error('Error creating table:', err.stack));

// 2️⃣ Insert a new user
// const insertUser = async () => {
//   const sql = 'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id';
//   const values = ['Bob', 'bob@example.com'];
//   try {
//     const result = await runQuery(sql, values);
//     console.log('Inserted user ID:', result.rows[0].id);
//   } catch (err) {
//     console.error('Insert error:', err.message);
//   }
// };
// // insertUser();

// 3️⃣ Select all users
// const getUsers = async () => {
//   const sql = 'SELECT id, name, email, created_at FROM users';
//   try {
//     const result = await runQuery(sql);
//     console.log('All users:', result.rows);
//   } catch (err) {
//     console.error('Select error:', err.message);
//   }
// };
// // getUsers();

// 4️⃣ Update a user's email by ID
// const updateUser = async () => {
//   const userId = 1;
//   const newEmail = 'bob.updated@example.com';
//   const sql = 'UPDATE users SET email = $1 WHERE id = $2';
//   const values = [newEmail, userId];
//   try {
//     const result = await runQuery(sql, values);
//     console.log(`Updated ${result.rowCount} row(s)`);
//   } catch (err) {
//     console.error('Update error:', err.message);
//   }
// };
// // updateUser();

// 5️⃣ Delete a user by ID
// const deleteUser = async () => {
//   const userId = 2;
//   const sql = 'DELETE FROM users WHERE id = $1';
//   const values = [userId];
//   try {
//     const result = await runQuery(sql, values);
//     console.log(`Deleted ${result.rowCount} row(s)`);
//   } catch (err) {
//     console.error('Delete error:', err.message);
//   }
// };
// // deleteUser();

// ---------------------------------------------------------------------------
// Graceful shutdown – close the pool when the process ends
// ---------------------------------------------------------------------------
process.on('SIGINT', () => {
  pool.end(() => {
    console.log('PostgreSQL pool closed');
    process.exit();
  });
});

// ---------------------------------------------------------------------------
// Quick test (uncomment the function you want to try):
// ---------------------------------------------------------------------------
// getUsers();
// insertUser();
// updateUser();
// deleteUser();
