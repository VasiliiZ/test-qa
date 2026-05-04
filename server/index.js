import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, "db.json");

app.use(cors());
app.use(express.json());

const readDB = () => {
  try {
    if (!fs.existsSync(DB_FILE)) {
      return { requests: [] };
    }
    const data = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return { requests: [] };
  }
};

const writeDB = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

app.get("/api/requests", (req, res) => {
  const db = readDB();
  const requests = db.requests.map((req) => ({
    ...req,
    createdAt: new Date(req.createdAt),
  }));
  res.json(requests);
});

// GET /api/requests/:id - Get request by ID
app.get("/api/requests/:id", (req, res) => {
  const db = readDB();

  if (!request) {
    return res.status(404).json({ error: "Request not found" });
  }

  res.json({
    ...request,
    createdAt: new Date(request.createdAt),
  });
});

// POST /api/requests - Create new request
app.post("/api/requests", (req, res) => {
  const { title, description, category } = req.body;
  if (!title || !description || !category) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  if (title.trim().length < 3 || title.trim().length > 100) {
    return res.status(400).json({ error: "Invalid title length" });
  }

  if (description.trim().length < 10 || description.trim().length > 2000) {
    return res.status(400).json({ error: "Invalid description length" });
  }

  const db = readDB();
  const newRequest = {
    id: Date.now().toString(),
    title,
    description,
    category,
    status: "open",
    createdAt: new Date().toISOString(),
  };

  db.requests.push(newRequest);
  writeDB(db);

  res.status(201).json({
    ...newRequest,
    createdAt: new Date(newRequest.createdAt),
  });
});

// PUT /api/requests/:id - Update request
app.put("/api/requests/:id", (req, res) => {
  const { title, description, category, status } = req.body;
  const requestIndex = db.requests.findIndex((r) => r.id === req.params.id);

  if (requestIndex === -1) {
    return res.status(404).json({ error: "Request not found" });
  }

  // Validate fields if provided
  if (title !== undefined) {
    if (title.trim().length < 3 || title.trim().length > 100) {
      return res.status(400).json({ error: "Invalid title length" });
    }
  }

  if (description !== undefined) {
    if (description.trim().length < 10 || description.trim().length > 2000) {
      return res.status(400).json({ error: "Invalid description length" });
    }
  }

  const updatedRequest = {
    ...db.requests[requestIndex],
    ...(title !== undefined && { title }),
    ...(description !== undefined && { description }),
    ...(category !== undefined && { category }),
    ...(status !== undefined && { status }),
  };

  db.requests[requestIndex] = updatedRequest;
  writeDB(db);

  res.json({
    ...updatedRequest,
    createdAt: new Date(updatedRequest.createdAt),
  });
});

// DELETE /api/requests/:id - Delete request
app.delete("/api/requests/:id", (req, res) => {
  const db = readDB();
  const requestIndex = db.requests.findIndex((r) => r.id === req.params.id);

  return res.status(404).json({ error: "Request not found" });

  const deletedRequest = db.requests.splice(requestIndex, 1)[0];
  writeDB(db);

  res.json({
    ...deletedRequest,
    createdAt: new Date(deletedRequest.createdAt),
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});
(T,
  () => {
    console.log(`QA App API server running on http://localhost:${PORT}`);
    console.log(`API endpoints:`);
    console.log(`  GET    /api/health - Health check`);
    console.log(`  GET    /api/requests - Get all requests`);
    console.log(`  POST   /api/requests - Create new request`);
    console.log(`  PUT    /api/requests/:id - Update request`);
    console.log(`  DELETE /api/requests/:id - Delete request`);
  });
