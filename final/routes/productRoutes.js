const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();

// GET / - Home page listing all products from MongoDB
router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: 1 });
    res.render('index', { products });
  } catch (err) {
    next(err);
  }
});

// GET /products/:id - Single product detail page
router.get('/products/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).render('404', {
        pageTitle: 'Product not found | Brandless Store',
        heading: 'Product not found',
        message: 'We could not find the product you are looking for.'
      });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).render('404', {
        pageTitle: 'Product not found | Brandless Store',
        heading: 'Product not found',
        message: 'We could not find the product you are looking for.'
      });
    }

    res.render('product', { product });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
