// rest-api-ts.ts
// Full CRUD REST API with TypeScript, in‑memory storage, pagination, Joi‑style validation (using Zod as example),
// rate limiting, and error handling.

// 1. Install dependencies (once):
// npm install express zod @types/express helmet express-rate-limit

// 2. Import required modules
import express, { Request, Response, NextFunction } from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { z } from "zod";

// 3. In‑memory "database" (replace with real DB later)
type Item = { id: number; name: string; category: string; price: number };
let items: Item[] = [
  { id: 1, name: "Widget A", category: "gadgets", price: 10 },
  { id: 2, name: "Gadget B", category: "gadgets", price: 25 },
];
let nextId = 3;

// 4. Validation schemas using Zod (similar to Joi)
const createItemSchema = z.object({
  name: z.string().min(1),
  category: z.enum(["gadgets", "tools", "other"]),
  price: z.number().int().min(0),
});
const updateItemSchema = createItemSchema.partial(); // fields are optional

// 5. Rate limiter (100 requests per 15 minutes)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

// 6. Express app setup
const app = express();
app.use(helmet());
app.use(limiter);
app.use(express.json()); // built‑in, replaces bodyParser

// 7. Pagination helper type
interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

// 8. GET all items with pagination and filtering
app.get("/api/items", (req: Request, res: Response) => {
  let filtered = items;
  if (req.query.category) {
    filtered = filtered.filter((i) => i.category === String(req.query.category));
  }
  if (req.query.minPrice !== undefined) {
    const min = Number(req.query.minPrice);
    filtered = filtered.filter((i) => i.price >= min);
  }

  const page = Number(req.query.page) || 1;
  const pageSize = Number(req.query.limit) || 10;
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);

  const meta: PaginationMeta = { page, pageSize, total, totalPages };
  res.json({ meta, data });
});

// 9. GET a single item by ID
app.get("/api/items/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const item = items.find((i) => i.id === id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});

// 10. POST create item with Zod validation
app.post("/api/items", (req: Request, res: Response) => {
  const result = createItemSchema.safeParse(req.body);
  if (!result.success) {
    return res
      .status(400)
      .json({ error: result.error.format(), message: "Invalid payload" });
  }
  const item: Item = {
    id: nextId++,
    name: result.data.name,
    category: result.data.category,
    price: result.data.price,
  };
  items.push(item);
  res.status(201).json(item);
});

// 11. PUT update item with partial validation
app.put("/api/items/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const item = items.find((i) => i.id === id);
  if (!item) return res.status(404).json({ message: "Item not found" });

  const result = updateItemSchema.safeParse(req.body);
  if (!result.success) {
    return res
      .status(400)
      .json({ error: result.error.format(), message: "Invalid payload" });
  }
  // Merge only provided fields
  Object.assign(item, result.data);
  res.json(item);
});

// 12. DELETE item
app.delete("/api/items/:id", (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return res.status(404).json({ message: "Item not found" });
  const removed = items.splice(index, 1)[0];
  res.json({ message: "Deleted", data: removed });
});

// 13. Global error handler (catch async errors)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

// 14. Start server
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
app.listen(PORT, () => {
  console.log(`🚀 TypeScript REST API running on http://localhost:${PORT}`);
});

// 15. Example curl commands (commented)
// // GET with pagination: curl "http://localhost:3000/api/items?page=1&limit=2&category=gadgets"
// // POST: curl -X POST -H "Content-Type: application/json" -d '{"name":"Gizmo","category":"gadgets","price":9.99}' http://localhost:3000/api/items
// // PUT partial: curl -X PUT -H "Content-Type: application/json" -d '{"price":12}' http://localhost:3000/api/items/1
// // DELETE: curl -X DELETE http://localhost:3000/api/items/1

console.log("rest-api-ts.ts OK (compiled check pending)");
