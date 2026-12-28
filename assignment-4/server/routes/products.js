const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

// GET /api/products — list all products from MongoDB
router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (typeof req.query.category === "string" && req.query.category.trim()) {
      filter.category = req.query.category.trim();
    }

    const products = await Product.find(filter).sort({ createdAt: 1, name: 1 });
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id — get single product details by slug id or Mongo ObjectId
router.get("/:id", async (req, res, next) => {
  try {
    const rawId = req.params.id.trim();
    let product = await Product.findOne({ id: rawId.toLowerCase() });

    if (!product && mongoose.isValidObjectId(rawId)) {
      product = await Product.findById(rawId);
    }

    if (!product) {
      return res.status(404).json({ error: `Product '${rawId}' not found.` });
    }

    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
