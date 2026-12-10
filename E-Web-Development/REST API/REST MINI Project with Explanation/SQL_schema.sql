# SQL_schema.sql - MySQL Database Schema

## Theory & Purpose
This file contains the MySQL database schema definition for the application. It creates the database structure including tables, columns, data types, indexes, and foreign key relationships. The schema is designed to support the user and item management features of the REST API.

## What This File Does
1. **Creates `users` table**:
   - `id`: INT, AUTO_INCREMENT, PRIMARY KEY
   - `name`: VARCHAR(100), NOT NULL
   - `email`: VARCHAR(150), UNIQUE, NOT NULL (ensures no duplicate emails)
   - `password`: VARCHAR(255), NOT NULL (stores bcrypt hashed passwords, never plain text)
   - `role`: ENUM('user', 'admin'), DEFAULT 'user' (role-based access control)
   - `created_at`: TIMESTAMP, DEFAULT CURRENT_TIMESTAMP (automatic creation time)
   - `updated_at`: TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP (automatic update time)
   - Index on `email` for fast user lookup during login

2. **Creates `items` table**:
   - `id`: INT, AUTO_INCREMENT, PRIMARY KEY
   - `title`: VARCHAR(200), NOT NULL (item name/title)
   - `description`: TEXT (optional detailed description)
   - `price`: DECIMAL(10, 2), NOT NULL (price with 2 decimal places)
   - `category`: VARCHAR(100), optional (for item categorization)
   - `tags`: JSON type (optional, stores array of tags like ["tech", "electronics"])
   - `created_by`: INT, FOREIGN KEY referencing `users(id)` with ON DELETE SET NULL
   - `created_at`: TIMESTAMP, DEFAULT CURRENT_TIMESTAMP
   - `updated_at`: TIMESTAMP, DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   - Indexes on `category`, `price`, and `created_at` for query performance

3. **Foreign key constraint**: `items.created_by REFERENCES users(id) ON DELETE SET NULL`
   - Ensures referential integrity: items can't exist without a valid user
   - When a user is deleted, their items have `created_by` set to NULL instead of being deleted

4. **Optional sample data** (commented out):
   - 3 sample users with bcrypt-hashed passwords and roles
   - 3 sample items (laptop, mouse, keyboard) with categories and prices
   - Useful for immediate testing after database setup

## Why This Structure
- **Normalization**: Users and items are separate tables with proper relationship
- **Security**: Email UNIQUE constraint prevents duplicate accounts; passwords never stored plain text
- **Role-based access**: ENUM role field allows 'user' or 'admin' differentiation
- **Performance**: Indexes on frequently queried columns (email, category, price, created_at)
- **Data integrity**: Foreign key constraint prevents orphaned items
- **Flexibility**: JSON tags field allows flexible tagging system
- **Timestamps**: Automatic created_at/updated_at tracking without manual triggers

## Schema Design Rationale
- **ENUM for role**: Restricts to valid values only ('user' or 'admin'), prevents invalid roles
- **DECIMAL for price**: Exact numeric precision, avoids floating-point errors common with FLOAT/DOUBLE
- **JSON for tags**: Flexible schema-less storage for tag arrays
- **ON DELETE SET NULL**: Safer than ON DELETE CASCADE; preserves items even if user is deleted
- **Timestamps**: Helps with auditing, sorting, and filtering by recency

## How It Connects to Other Files
- **`server.js`**: Uses `require('./src/config/database')` which creates a MySQL connection pool from this schema
- **`src/services/userService.js`**: Executes queries against `users` table (INSERT, SELECT, UPDATE)
- **`src/services/itemService.js`**: Executes queries against `items` table (INSERT, SELECT, UPDATE, DELETE)
- **`src/middleware/auth.js`**: Queries `users` table to verify JWT token payload matches database
- **`bcrypt`**: Hashes passwords before storing in `users.password` column
- **`npm install`**: mysql2 package enables connection to this MySQL schema

## Example Table Structures
```sql
-- users table structure
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email ON users(email)
);

-- items table structure
CREATE TABLE items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100),
  tags JSON,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_items_category ON items(category),
  INDEX idx_items_price ON items(price),
  INDEX idx_items_created ON items(created_at)
);
```

## Database Setup
1. Create database: `CREATE DATABASE corporate_api;`
2. Import schema: `mysql -u root -p corporate_api < SQL_schema.sql`
3. Verify tables: `SHOW TABLES;` → should show `users`, `items`
-- Corporate REST API Backend - MySQL Schema
-- ------------------------------------------------------

-- Drop tables if they exist (for fresh setup)
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS users;

-- ------------------------------------------------------
-- Users Table
-- ------------------------------------------------------
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Index for faster email lookups
CREATE INDEX idx_users_email ON users(email);

-- ------------------------------------------------------
-- Items Table
-- ------------------------------------------------------
CREATE TABLE items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100),
  tags JSON,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  -- Foreign key constraint to users table
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Index for faster filtering and sorting
CREATE INDEX idx_items_category ON items(category);
CREATE INDEX idx_items_price ON items(price);
CREATE INDEX idx_items_created ON items(created_at);

-- ------------------------------------------------------
-- Sample Data (Optional - for testing)
-- ------------------------------------------------------
-- INSERT INTO users (name, email, password, role) VALUES
--   ('John Doe', 'john@example.com', '$2a$12$LQv3eXyGHK1Y6l5YStUe/.', 'user'),
--   ('Jane Smith', 'jane@example.com', '$2a$12$LQv3eXyGHK1Y6l5YStUe/.', 'admin'),
--   ('Admin User', 'admin@example.com', '$2a$12$LQv3eXyGHK1Y6l5YStUe/.', 'admin');

-- INSERT INTO items (title, description, price, category, created_by) VALUES
--   ('Laptop', 'High-performance laptop', 999.99, 'Electronics', 1),
--   ('Mouse', 'Ergonomic wireless mouse', 29.99, 'Electronics', 1),
--   ('Keyboard', 'Mechanical gaming keyboard', 79.99, 'Electronics', 1);