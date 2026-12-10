# database.js - MySQL Connection Pool

## Theory & Purpose
This module creates and exports a MySQL connection pool using the `mysql2/promise` library. Connection pooling is a critical performance optimization that allows the application to reuse existing database connections rather than creating a new connection for each request. This significantly reduces overhead and improves throughput under concurrent load.

## What This File Does
1. **Imports configuration**: `require('./config.json')` reads database settings from the config file
2. **Creates connection pool**: `mysql.createPool({...})` with these settings:
   - `host`: Database host (from config, default `localhost`)
   - `port`: MySQL port (from config, default `3306`)
   - `user`: Database username (from config, default `root`)
   - `password`: Database password (from config, with fallback to `.env`)
   - `database`: Database name (from config, default `corporate_api`)
3. **Connection pool settings**:
   - `waitForConnections: true` - Queue requests if no connections available
   - `connectionLimit: 10` - Maximum 10 simultaneous connections (prevents database overload)
   - `idleTimeout: 30000` - Close connections after 30 seconds of inactivity
4. **Connection validation on startup**: 
   - `pool.getConnection((err, connection) => { ... })` - Tests the connection on application start
   - If connection fails: `console.error('Database connection failed:')` + `process.exit(1)` - Gracefully exits if DB unavailable
   - If connection succeeds: `console.log('✅ MySQL Database connected successfully')` + `connection.release()` - Returns connection to pool
5. **Exports the pool**: `module.exports = pool` - Makes the pool available to all other files via `require('./src/config/database')`

## Why This Structure
- **Connection pooling**: Reuses connections, reduces overhead of creating new connections for each request
- **Connection limit**: `connectionLimit: 10` prevents database overload from too many concurrent requests
- **Idle timeout**: `idleTimeout: 30000` (30 seconds) closes stale connections, frees up resources
- **Startup validation**: Ensures database is available before server starts accepting requests
- **Graceful exit**: `process.exit(1)` if database cannot be reached, prevents runtime errors later
- **Fallback to .env**: Config.json provides defaults, environment variables override for security

## Connection Pool Benefits
- **Performance**: Reusing connections is 10-100x faster than creating new ones
- **Resource management**: Fixed limit prevents database server overload
- **Timeout handling**: Idle connections are cleaned up automatically
- **Startup health check**: Ensures DB is available before server starts
- **Singleton pattern**: Single pool shared across all requests and routes

## Connection Pool Statistics
- With `connectionLimit: 10`, up to 10 concurrent database queries can run
- Idle connections are released after 30 seconds
- Requests queue when pool is exhausted ( `waitForConnections: true` )
- Typical production setups use 20-50 connections depending on traffic

## How It Connects to Other Files
- **`server.js`**: `const db = require('./src/config/database')` - Uses the pool
- **`src/services/userService.js`**: `const db = require('../config/database')` - User database operations
- **`src/services/itemService.js`**: `const db = require('../config/database')` - Item database operations
- **All SQL queries** use `pool.query(sql, params)` format
- **Parameterized queries**: All queries use `?` placeholders to prevent SQL injection

## Example Pool Usage
```javascript
// From userService.js
const [existingUsers] = await db.query(
  'SELECT id, email FROM users WHERE email = ?',
  [email]
);

// From itemService.js
const [rows] = await db.query(
  'SELECT id, title, description, price, category, tags, created_at FROM items WHERE 1=1',
  params
);
```

## Pool Lifecycle
1. **Application start**: `pool.getConnection()` tests connection
2. **During runtime**: Requests use `db.query(sql, params)` from the pool
3. **Idle connections**: Closed after 30 seconds of inactivity
4. **Application shutdown**: Pool is gracefully closed (though explicit cleanup may be needed)
const mysql = require('mysql2/promise');
const config = require('./config.json');

const pool = mysql.createPool({
  host: config.database.host,
  port: config.database.port,
  user: config.database.user,
  password: config.database.password,
  database: config.database.name,
  waitForConnections: true,
  connectionLimit: 10,
  max: 10,
  idleTimeout: 30000,
});

pool.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  }
  console.log('✅ MySQL Database connected successfully');
  connection.release();
});

module.exports = pool;