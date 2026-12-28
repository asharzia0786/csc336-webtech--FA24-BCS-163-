const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const requestLogger = require("./middleware/logger");
const { apiNotFound, errorHandler } = require("./middleware/errorHandler");
const productsRouter = require("./routes/products");
const authRouter = require("./routes/auth");
const ordersRouter = require("./routes/orders");

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const FRONTEND_DIR = path.join(__dirname, "..");

// Standard middleware
app.use(cors());
app.use(express.json());

// Custom request logger middleware
app.use(requestLogger);

// Health check
app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "brandless-store-api" });
});

// REST API routes
app.use("/api/products", productsRouter);
app.use("/api/auth", authRouter);
app.use("/api/orders", ordersRouter);
app.use("/api", apiNotFound);

// Serve only the public frontend files (never expose server/, .env, or package files)
const PUBLIC_FILES = new Set([
  "index.html",
  "product.html",
  "cart.html",
  "login.html",
  "register.html",
  "script.js",
  "styles.css",
  "bootstrap.min.css",
  "bootstrap-icons.css",
]);

app.use("/assets", express.static(path.join(FRONTEND_DIR, "assets")));
app.use("/fonts", express.static(path.join(FRONTEND_DIR, "fonts")));

app.get("/", (_req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, "index.html"));
});

app.get("/:file", (req, res, next) => {
  if (PUBLIC_FILES.has(req.params.file)) {
    return res.sendFile(path.join(FRONTEND_DIR, req.params.file));
  }
  next();
});

// Fallback 404 for unknown non-API routes
app.use((_req, res) => {
  res.status(404).send("Not Found");
});

// Centralized error handler
app.use(errorHandler);

async function start() {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not set. Add it to server/.env before starting.");
  }

  await connectDB(process.env.MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Brandless Store server running at http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err.message);
  process.exit(1);
});
