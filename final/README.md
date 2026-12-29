# Brandless Store — CSC336 Web Technologies Lab Final

## Student & Personal Numbers
- **Name:** Muhammad Ashar Zia
- **Roll Number:** FA24-BCS-163
- **N** (last two digits of roll number): `63`
- **P** = `(N mod 5) + 8` (number of products seeded): `11`
- **Q** = `(N mod 5) + 3` (maximum quantity per product in cart): `6`
- **T** = `N × 100` (free shipping threshold in Rs.): `6300`

## How to Run the Project

### 1. Required Environment Variables
Create a `.env` file inside `final/` (copy from `.env.example`):

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/final_lab
SESSION_SECRET=replace_with_a_long_random_secret
```

### 2. Install, Seed, and Start
```bash
cd final
npm install
npm run seed
npm start
```

Open `http://localhost:3000` in your browser. Running `npm run seed` more than once is safe: it deletes existing products and inserts exactly 11 products (`P = 11`).

## Routes
- `GET /` — Loads all products from MongoDB with `Product.find()` and renders `views/index.ejs` (shows `"No products available"` if empty).
- `GET /products/:id` — Loads a single product with `Product.findById()` and renders `views/product.ejs`, or returns a styled `404` page if the ID is invalid or missing.
- `GET /cart` — Fetches cart products in one query using `$in`, drops deleted products with a flash message, computes subtotal/shipping/grand total on the server, and renders `views/cart.ejs`.
- `POST /cart/add/:id` — Checks product existence, stock, and limits (`Q = 6`, `stock`), updates `req.session.cart`, sets a flash message, and redirects back (PRG).
- `POST /cart/update/:id` — Updates a cart item quantity enforcing `Q = 6` and `stock`; a quantity of `0` or less removes the item.
- `POST /cart/remove/:id` — Removes a single item from `req.session.cart` and redirects to `/cart`.
- `POST /cart/clear` — Empties `req.session.cart` and redirects to `/cart`.
- `* (404 handler)` — Catch-all middleware for unknown URLs rendering styled `views/404.ejs`.
- `(err, req, res, next)` — Four-parameter error handler logging errors server-side and rendering generic `views/500.ejs`.

## Files Created / Changed (inside `final/`)
- `final/.gitignore` — Excludes `node_modules/` and `.env` from Git.
- `final/.env.example` — Template with placeholder environment variables.
- `final/package.json` — Dependencies (`express`, `ejs`, `mongoose`, `dotenv`, `express-session`, `connect-flash`) and `start`/`seed` scripts.
- `final/package-lock.json` — Dependency lockfile.
- `final/config.js` — Personal constants (`ROLL_NUMBER`, `N`, `SEED_COUNT`, `MAX_QTY_PER_ITEM`, `FREE_SHIPPING_THRESHOLD`, `SHIPPING_FEE`).
- `final/app.js` — Express server setup, MongoDB connection, session/flash config, custom middleware, routes, and 404/500 handlers.
- `final/seed.js` — Idempotent seed script inserting 11 Brandless products.
- `final/models/Product.js` — Mongoose schema/model for products with validation and timestamps.
- `final/routes/productRoutes.js` — Router for `GET /` and `GET /products/:id`.
- `final/routes/cartRoutes.js` — Router for `GET /cart`, `POST /cart/add/:id`, `POST /cart/update/:id`, `POST /cart/remove/:id`, and `POST /cart/clear`.
- `final/middleware/requestLogger.js` — Custom request logger printing method, URL, status code, and response time in ms.
- `final/middleware/viewLocals.js` — Middleware setting `res.locals.cartCount` and `res.locals.flash` for all views.
- `final/views/partials/header.ejs` — Shared header partial with top bar, nav, cart badge, and flash banner.
- `final/views/partials/footer.ejs` — Shared footer partial.
- `final/views/index.ejs` — Home page looping over DB products with Add to Cart forms.
- `final/views/product.ejs` — Product detail page with stock status and quantity Add to Cart form.
- `final/views/cart.ejs` — Cart page with update/remove/clear forms and server-calculated totals.
- `final/views/404.ejs` — Styled 404 error page using shared layout.
- `final/views/500.ejs` — Styled generic 500 error page using shared layout.
- `final/public/styles.css` — Original Assignment 2 styles extended for stock status, flash banners, cart table, and error pages.
- `final/public/bootstrap.min.css`, `final/public/bootstrap-icons.css`, `final/public/fonts/`, `final/public/assets/` — Moved unchanged from baseline root into `final/public/`.
- `final/index.html`, `final/product.html` — Removed after converting to EJS views.
- `final/README.md` — Project documentation (this file).
- `final/FA24-BCS-163-final.pdf` — Final submission PDF report.

## AI Tools Used
- Google Antigravity (Gemini) — used to plan, implement, test, and document the tasks in `final/`.
