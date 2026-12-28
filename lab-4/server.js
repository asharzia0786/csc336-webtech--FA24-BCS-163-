const path = require("path");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());

const PRODUCTS = [
  {
    id: 1,
    name: "Kitchen Towel Roll",
    category: "Kitchen products",
    price: 550,
    inStock: true,
  },
  {
    id: 2,
    name: "Hygiene Tissue Box",
    category: "Paper products",
    price: 500,
    inStock: true,
  },
  {
    id: 3,
    name: "Toilet Paper Pack",
    category: "Paper products",
    price: 850,
    inStock: true,
  },
  {
    id: 4,
    name: "Dish Wash",
    category: "Cleaning supplies",
    price: 280,
    inStock: true,
  },
  {
    id: 5,
    name: "Pop-Up Tissue",
    category: "Paper products",
    price: 200,
    inStock: true,
  },
  {
    id: 6,
    name: "Floor Cleaner",
    category: "Cleaning supplies",
    price: 330,
    inStock: false,
  },
];

// Single API route: GET /api/products
app.get("/api/products", (_req, res) => {
  res.status(200).json(PRODUCTS);
});

// Serve the plain HTML page at "/"
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Lab 4 server running at http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/products`);
});
