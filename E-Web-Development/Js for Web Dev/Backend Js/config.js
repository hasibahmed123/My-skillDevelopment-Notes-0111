// config.js
// ---------------------------------------------------------------
// Backend Configuration Notes (Node.js / Express)
// This file explains how to manage environment‑specific settings,
// load environment variables, and centralise configuration for
// the application, database, and third‑party services.
// ---------------------------------------------------------------

// 1️⃣  Environment variables with dotenv
// ---------------------------------------------------------------
// • Create a `.env` file at the project root (never commit it).
// • Use the `dotenv` package to load it early in the entry point.
// • Example .env file:
/*
PORT=3000
NODE_ENV=development
JWT_SECRET=super-secret-key
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=mydb
*/
// • Load configuration:
/*
require('dotenv').config();
// Or, if you use import syntax (Node >=14):
// import 'dotenv/config';
*/

// 2️⃣  Centralised config object
// ---------------------------------------------------------------
// Build a config object that reads from env vars and provides defaults.
/*
const config = {
  port: parseInt(process.env.PORT, 10) || 3000,
  env: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'change-me-in-production',
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    name: process.env.DB_NAME || 'mydb',
  },
};

module.exports = config;
*/
// • Usage in other files:
/*
const config = require('./config');
// config.port, config.database, etc.
*/

// 3️⃣  Using the `config` npm package (convention‑over‑convention)
// ---------------------------------------------------------------
// The `config` package follows the 12‑factor app pattern and allows
// multiple config files (default.json, development.json, production.json).
// npm install config
//
// Example directory structure:
//   config/
//     default.json
//     development.json
//     production.json
//
// default.json:
// {
//   "port": 3000,
//   "db": { "host": "localhost", "port": 5432 }
// }
// development.json:
// {
//   "db": { "host": "localhost", "username": "dev_user" }
// }
// production.json:
// {
//   "db": { "host": "prod-db.example.com" }
// }
// Then in code:
/*
const config = require('config');
// config.get('db') returns the appropriate DB config based on NODE_ENV.
//*/

// 4️⃣  Secrets management in production
// ---------------------------------------------------------------
// • Never hard‑code secrets (JWT secrets, DB passwords).
// • Use cloud secret managers (AWS Secrets Manager, Azure Key Vault,
//   HashiCorp Vault) or platform‑provided environment variables.
// • Rotate secrets regularly and restrict access via IAM policies.

// ---------------------------------------------------------------
// End of config.js
// ---------------------------------------------------------------