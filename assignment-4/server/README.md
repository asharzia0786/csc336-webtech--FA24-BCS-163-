# Brandless Store Backend (`server/`)

Node.js + Express REST API connected to **MongoDB** via Mongoose, with `bcryptjs` password hashing and JWT authentication.

## Database Expected

- **MongoDB** (local MongoDB Server 8.x running at `mongodb://127.0.0.1:27017`, or a MongoDB Atlas URI).
- Database name: `brandless_store` (created automatically when seeded/used).
- Collections created automatically:
  - `products` (seeded from `seed/seedProducts.js`)
  - `users` (`name`, unique lowercase `email`, `passwordHash` — plain-text passwords are never stored)
  - `orders` (linked to `users` and `products`, with server-computed `subtotal`, `deliveryFee`, and `total`)

## Setup & How to Run

1. Make sure MongoDB is running locally (default port `27017`). On Windows, start the **MongoDB Server** service if it is not already running.
2. Open a terminal in `assignment-4/server/`:
   ```bash
   cd assignment-4/server
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create `.env` from `.env.example` (if `.env` does not already exist) and set a strong `JWT_SECRET`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/brandless_store
   JWT_SECRET=your-long-random-secret-here
   JWT_EXPIRES_IN=7d
   ```
5. Seed the 8 products into MongoDB (safe to re-run — uses upsert):
   ```bash
   npm run seed
   ```
6. Start the server:
   ```bash
   npm start
   ```
   (Or `npm run dev` to auto-reload on edits.)
7. Open [http://localhost:5000](http://localhost:5000) in your browser. The Express server serves both the REST API (`/api/*`) and the updated frontend pages.

> Note: If you open the frontend HTML via VS Code Live Server (`localhost:5500`), `script.js` automatically calls `http://localhost:5000/api` with CORS enabled.

## API Endpoints Summary

| Method | Endpoint | Auth | Status Codes | Description |
|--------|----------|------|--------------|-------------|
| `GET` | `/api/health` | Public | `200` | Server health check |
| `GET` | `/api/products` | Public | `200` | List all products from MongoDB |
| `GET` | `/api/products/:id` | Public | `200`, `404` | Get a single product by slug `id` or MongoDB `_id` |
| `POST` | `/api/auth/register` | Public | `201`, `400`, `409` | Register a new user (hashed password) |
| `POST` | `/api/auth/login` | Public | `200`, `400`, `401` | Log in and receive a JWT |
| `GET` | `/api/auth/me` | Bearer JWT | `200`, `401` | Return the authenticated user's profile |
| `POST` | `/api/orders` | Bearer JWT | `201`, `400`, `401`, `404` | Create an order for the logged-in user |
| `GET` | `/api/orders` | Bearer JWT | `200`, `401` | List orders for the logged-in user |

## Custom Middleware

- `middleware/logger.js` — logs method, URL, status code, and response duration for every request.
- `middleware/auth.js` — verifies `Authorization: Bearer <token>` and attaches `req.user`, returning `401` when missing or invalid.
- `middleware/errorHandler.js` — returns clean `404` JSON for unknown `/api/*` routes and handles validation/cast/duplicate-key errors consistently.
