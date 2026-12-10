// mysql-connection.js
// ---------------------------------------------------------------
// MySQL connection and basic CRUD using the 'mysql' npm package.
// Prerequisites (run once in the terminal):
//   cd "C:\Users\Hasib\OneDrive\Desktop\Js for Web Dev\Database JS"
//   npm init -y
//   npm install mysql
//
// This file demonstrates:
//   1. Creating a connection pool (recommended for production)
//   2. Connecting with authentication credentials
//   3. Performing SELECT, INSERT, UPDATE, DELETE queries
//   4. Proper error handling and releasing the connection/pool
//
// ---------------------------------------------------------------

// Import the mysql module
const mysql = require('mysql');

// Configuration object – replace with your own DB credentials
const dbConfig = {
  host: 'localhost',       // DB server address
  user: 'root',          // MySQL user
  password: 'password',  // MySQL password
  database: 'mydb',      // Name of the database to use
  // Optional: port if MySQL is not on the default 3306
  // port: 3306,
};

// Create a connection pool (allows re‑using connections)
const pool = mysql.createPool(dbConfig);

// Helper function to run a query and return a Promise
function runQuery(sql, values = []) {
  return new Promise((resolve, reject) => {
    pool.getConnection((err, connection) => {
      if (err) {
        // Could not get a connection from the pool
        return reject(err);
      }

      connection.query(sql, values, (error, results, fields) => {
        // Release the connection back to the pool
        connection.release();

        if (error) {
          return reject(error);
        }
        resolve({ results, fields });
      });
    });
  });
}

// ---------------------------------------------------------------------------
// Example CRUD operations (commented out – uncomment to test)
// ---------------------------------------------------------------------------

// 1️⃣ Create a table (run once)
// const createTableQuery = `
//   CREATE TABLE IF NOT EXISTS users (
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     name VARCHAR(100) NOT NULL,
//     email VARCHAR(100) UNIQUE,
// created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//   );
// `;
// runQuery(createTableQuery)
//   .then(() => console.log('Table "users" ensured.'))
//   .catch(err => console.error('Error creating table:', err.message));

// 2️⃣ Insert a new user
// const insertUser = async () => {
//   const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
//   const values = ['Alice', 'alice@example.com'];
//   try {
//     const { results } = await runQuery(sql, values);
//     console.log('Inserted user ID:', results.insertId);
//   } catch (err) {
//     console.error('Insert error:', err.message);
//   }
// };
// // insertUser();

// 3️⃣ Select all users
// const getUsers = async () => {
//   const sql = 'SELECT id, name, email, created_at FROM users';
//   try {
//     const { results } = await runQuery(sql);
//     console.log('All users:', results);
//   } catch (err) {
//     console.error('Select error:', err.message);
//   }
// };
// // getUsers();

// 4️⃣ Update a user's email by ID
// const updateUser = async () => {
//   const userId = 1;
//   const newEmail = 'alice.new@example.com';
//   const sql = 'UPDATE users SET email = ? WHERE id = ?';
//   const values = [newEmail, userId];
//   try {
//     const { affectedRows } = await runQuery(sql, values);
//     console.log(`Updated ${affectedRows} row(s)`);
//   } catch (err) {
//     console.error('Update error:', err.message);
//   }
// };
// // updateUser();

// 5️⃣ Delete a user by ID
// const deleteUser = async () => {
//   const userId = 2;
//   const sql = 'DELETE FROM users WHERE id = ?';
//   const values = [userId];
//   try {
//     const { affectedRows } = await runQuery(sql, values);
//     console.log(`Deleted ${affectedRows} row(s)`);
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
    console.log('MySQL pool closed');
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
