// demo-db.js
// ---------------------------------------------------------------
// Demonstration file that shows how to use both MySQL and
// PostgreSQL connection modules from the same Node.js script.
// It does NOT run both simultaneously; it merely imports the
// configuration and shows the required imports/exports.
// ---------------------------------------------------------------

// 1️⃣  MySQL connection module (see mysql-connection.js)
//    The module exports a configured mysql Pool named `pool` and a
//    helper function `runQuery`.  You can import it like:
//    const mysql = require('./mysql-connection');
//    // mysql.pool   -> mysql Pool
//    // mysql.runQuery(sql, values) -> Promise

// 2️⃣  PostgreSQL connection module (see postgres-connection.js)
//    The module exports a configured pg Pool named `pool` and a
//    helper function `runQuery`.  You can import it like:
//    const pg = require('./postgres-connection');
//    // pg.pool   -> pg Pool
//    // pg.runQuery(sql, params) -> Promise

// ---------------------------------------------------------------------------
// Example of how you might switch between the two drivers:
// ---------------------------------------------------------------------------

// // Uncomment the driver you want to use for this run:
// const db = require('./mysql-connection');   // or './postgres-connection'

// // Example query using the imported runQuery helper:
// (async () => {
//   try {
//     // Replace the SQL and values with whatever you need:
//     const sql = 'SELECT * FROM users WHERE id = ?';
//     const values = [1];
//     const { results } = await db.runQuery(sql, values);
//     console.log('Query results:', results);
//   } catch (err) {
//     console.error('Database error:', err.message);
//   }
// })();

// ---------------------------------------------------------------------------
// NOTE:  To actually run a query you must have the corresponding DB
// running with the proper credentials, tables, and data.
// The code above is only illustrative.
// ---------------------------------------------------------------------------
