# swagger.js - Swagger/OpenAPI Documentation Loader

## Theory & Purpose
This module integrates Swagger UI with the Express application to serve interactive API documentation. It loads the OpenAPI 3.0 specification from `swagger-output.json` and makes it available at the `/api-docs` endpoint, allowing developers to test API endpoints directly from the browser without external tools like Postman.

## What This File Does
1. **Loads swagger specification**: Reads the `swagger-output.json` file which contains the complete OpenAPI specification
2. **Configures swagger-ui-express**: Sets up the Swagger UI middleware with the specification
3. **Mounts at `/api-docs`**: Makes the documentation UI accessible at `http://localhost:3000/api-docs`
4. **Logs confirmation**: Outputs "📄 Swagger documentation available at /api-docs" to the console when loaded
5. **Enables interactive testing**: Developers can click "Try it out" buttons and send real requests from the browser

## Why This Structure
- **Interactive documentation**: Developers can test endpoints without leaving the browser
- **Auto-generated from code**: The swagger-spec is derived from Zod schemas and route definitions
- **Zero configuration**: Just add the middleware and it works
- **Live documentation**: Keeps API documentation in sync with actual implementation

## How It Connects to Other Files
- **`swagger-output.json`**: The JSON file containing the complete API specification (paths, components, schemas)
- **`server.js`**: Uses `swagger(app)` function to integrate Swagger UI
- **`generate-swagger.js`** (earlier in project): Script that generates the `swagger-output.json` from the codebase

## Example Integration in server.js
```javascript
const swagger = require('./swagger');
// ...
swagger(app); // Mounts Swagger UI at /api-docs
```

## Benefits
- **No external documentation needed**: Documentation is self-contained
- **Live testing**: Send real requests with actual data from the browser
- **Schema validation**: See request/response structures defined by Zod schemas
- **Authentication support**: Built-in authorization header setup for JWT tokens
- **Version tracking**: Version comes from `package.json` or code comments
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');

module.exports = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  console.log('📄 Swagger documentation available at /api-docs');
};