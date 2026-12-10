# Corporate REST API Backend Template

## Overview
A scalable and secure REST API backend template built with **Node.js**, **Express.js**, and **MySQL**. This template follows clean architecture principles and includes all the essential features for corporate-backed applications.

## Features
- ✅ Clean, scalable architecture (Routes → Controllers → Services → Middleware → Config → Validators → Utils)
- ✅ JWT authentication with refresh tokens
- ✅ Role-based authorization (user/admin)
- ✅ User registration, login, profile management
- ✅ CRUD operations with pagination, filtering, sorting, and search
- ✅ bcrypt password hashing (12 salt rounds)
- ✅ Zod request validation
- ✅ Centralized error handling
- ✅ Helmet security headers
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ XSS sanitization
- ✅ Input sanitization against injection
- ✅ Pagination utility
- ✅ Swagger/OpenAPI documentation
- ✅ Environment variable configuration
- ✅ Database connection pooling

## Prerequisites
- Node.js (>= 14.0.0)
- MySQL (>= 5.7)
- npm or yarn

## Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd rest-api-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Setup
Copy the `.env` file and configure your settings:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```
NODE_ENV=development
PORT=3000
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=1d
REFRESH_SECRET=your-refresh-secret-key
REFRESH_EXPIRES_IN=30d
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your-mysql-password
DB_NAME=corporate_api
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

### 4. Database Setup
1. Create the database:
   ```sql
   CREATE DATABASE corporate_api;
   ```
2. Import the SQL schema:
   ```bash
   mysql -u root -p corporate_api < SQL_schema.sql
   ```

### 5. Run the application
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will start at `http://localhost:3000`.

## API Documentation
Swagger/OpenAPI documentation is available at:
- **UI**: http://localhost:3000/api-docs
- **JSON**: http://localhost:3000/swagger-output.json

## Project Structure
```
rest-api-backend/
├── .env                    # Environment variables
├── server.js               # Entry point
├── swagger-output.json     # Swagger/OpenAPI documentation JSON
├── SQL_schema.sql          # Database schema
├── README.md               # This file
├── generate-swagger.js     # Script to generate swagger docs
└── src/
    ├── config/             # Configuration files
    │   ├── config.json     # App configuration
    │   └── database.js     # MySQL connection pool
    ├── middleware/         # Express middleware
    │   ├── auth.js         # JWT authentication
    │   └── errorHandler.js # Centralized error handling
    ├── routes/             # API routes
    │   ├── userRoutes.js   # User authentication & profile routes
    │   ├── itemRoutes.js   # Item CRUD routes (protected)
    │   └── index.js        # Route registration
    ├── services/           # Business logic services
    │   ├── userService.js  # User business logic
    │   └── itemService.js  # Item business logic
    ├── validators/         # Zod validation schemas
    │   ├── userValidators.js
    │   └── itemValidators.js
    └── utils/              # Utility functions
        └── pagination.js   # Pagination helper
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Users (Authenticated)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/profile` | Get user profile |
| PUT | `/api/users/profile` | Update user profile |
| PUT | `/api/users/password` | Change password |
| PUT | `/api/users/email` | Change email |

### Items (Authenticated, Role-Based)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items (with filtering, sorting, pagination) |
| POST | `/api/items` | Create a new item |
| GET | `/api/items/:id` | Get item by ID |
| PUT | `/api/items/:id` | Update item |
| DELETE | `/api/items/:id` | Delete item |

## Authentication & Authorization
- **JWT Access Token**: Sent in `Authorization: Bearer <token>` header
- **JWT Refresh Token**: Obtained upon login, used to get new access tokens
- **Role Middleware**: `authorize('user', 'admin')` restricts access based on user role
- Public routes: `/api/auth/register`, `/api/auth/login`
- Protected routes: All other routes require valid JWT token

## Validation
All requests are validated using **Zod** schemas. Validation errors return:
```json
{
  "success": false,
  "message": "Validation failed",
  "details": ["field: error message"]
}
```

## Rate Limiting
- Default: 100 requests per 15 minutes per IP
- Configurable via `RATE_LIMIT_WINDOW_MS` and `RATE_LIMIT_MAX` environment variables

## Security Headers
- **Helmet**: Sets various HTTP headers for security
- **CORS**: Configurable cross-origin resource sharing
- **XSS Clean**: Prevents XSS attacks
- **Sanitization**: Input sanitization against injection attacks

## Logging
- Errors are logged to console with stack traces
- Production mode: sensitive stack traces are hidden