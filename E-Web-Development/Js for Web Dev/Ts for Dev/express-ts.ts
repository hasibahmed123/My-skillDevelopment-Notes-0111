// express-ts.ts
// Express + TypeServer: basic app setup, typed routes, middleware, and error handling.

// 1. Install dependencies (once):
// npm install express @types/express body-parser cors helmet morgan

// 2. Import and configure Express
import express, { Request, Response, NextFunction } from "express";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

const app = express();

// 3. Middleware setup
app.use(helmet()); // secure HTTP headers
app.use(cors()); // enable CORS for all origins
app.use(morgan("dev")); // HTTP request logger
app.use(bodyParser.json()); // parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // parse URL-encoded bodies

// 4. Define typed request interface (optional extension)
interface UserRequest extends Request {
  userId?: string; // custom property for demo
}

// 5. Typed route – GET /api/users
app.get("/api/users", (req: Request, res: Response) => {
  // In a real app fetch from DB; here we just return dummy data
  const users: Array<{ id: number; name: string }> = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
  ];
  res.json(users);
});

// 6. Route with URL parameter and typed request extension
app.get("/api/users/:id", (req: UserRequest, res: Response) => {
  const id = parseInt(req.params.id, 10);
  // Simulate DB lookup
  const user = { id, name: `User ${id}` };
  res.json(user);
});

// 7. POST route with validated body (using a simple interface)
interface CreateUserBody {
  name: string;
  email: string;
}
app.post("/api/users", (req: Request, res: Response) => {
  const { name, email } = req.body as CreateUserBody;
  // Basic validation
  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }
  const newUser = { id: Date.now(), name, email };
  res.status(201).json(newUser);
});

// 8. PUT route – update user
app.put("/api/users/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const updates = req.body; // in practice validate with a schema (e.g., Zod, Joi)
  res.json({ id, updates });
});

// 9. DELETE route
app.delete("/api/users/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  res.json({ message: `User ${id} deleted` });
});

// 10. Global error‑handling middleware
app.use(
  (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ error: "Internal Server Error" });
  }
);

// 11. Start server
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
app.listen(PORT, () => {
  console.log(`Express TypeScript server listening on http://localhost:${PORT}`);
});

// 12. Optional: export app for testing
// export default app;
