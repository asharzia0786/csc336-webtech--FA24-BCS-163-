const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const {
  MAX_QTY_PER_ITEM,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE
} = require('../config');

const router = express.Router();

// GET /cart - Display the shopping cart with one DB query ($in)
router.get('/', async (req, res, next) => {
  try {
    const cart = Array.isArray(req.session.cart) ? req.session.cart : [];

    if (cart.length === 0) {
      return res.render('cart', {
        items: [],
        subtotal: 0,
        shipping: 0,
        isFreeShipping: false,
        amountForFreeShipping: FREE_SHIPPING_THRESHOLD,
        grandTotal: 0,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        maxQtyPerItem: MAX_QTY_PER_ITEM
      });
    }

    const validIds = cart
      .map((item) => item.productId)
      .filter((id) => mongoose.Types.ObjectId.isValid(id));

    const products = await Product.find({ _id: { $in: validIds } });
    const productMap = new Map(products.map((p) => [p._id.toString(), p]));

    const items = cart
      .filter((item) => productMap.has(item.productId))
      .map((item) => {
        const product = productMap.get(item.productId);
        return {
          product,
          qty: item.qty,
          lineTotal: product.price * item.qty
        };
      });

    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
    const shipping = items.length === 0 || isFreeShipping ? 0 : SHIPPING_FEE;
    const amountForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const grandTotal = subtotal + shipping;

    return res.render('cart', {
      items,
      subtotal,
      shipping,
      isFreeShipping,
      amountForFreeShipping,
      grandTotal,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      maxQtyPerItem: MAX_QTY_PER_ITEM
    });
  } catch (err) {
    next(err);
  }
});

// POST /cart/add/:id - Add a product to the session cart
router.post('/add/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const redirectBack = req.get('Referer') || '/';

    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.flash('error', 'Product not found.');
      return res.redirect(redirectBack);
    }

    const product = await Product.findById(id);
    if (!product) {
      req.flash('error', 'Product not found.');
      return res.redirect(redirectBack);
    }

    if (product.stock <= 0) {
      req.flash('error', `${product.name} is out of stock.`);
      return res.redirect(redirectBack);
    }

    const rawQty = parseInt(req.body.quantity, 10);
    const requestedQty = Number.isNaN(rawQty) ? 1 : rawQty;

    if (requestedQty < 1) {
      req.flash('error', 'Quantity must be at least 1.');
      return res.redirect(redirectBack);
    }

    if (!Array.isArray(req.session.cart)) {
      req.session.cart = [];
    }

    const existingItem = req.session.cart.find(
      (item) => item.productId === product._id.toString()
    );
    const currentQty = existingItem ? existingItem.qty : 0;
    const newQty = currentQty + requestedQty;

    const effectiveLimit = Math.min(MAX_QTY_PER_ITEM, product.stock);

    if (newQty > MAX_QTY_PER_ITEM) {
      req.flash(
        'error',
        `Cannot add more ${product.name}. Maximum allowed per product is ${MAX_QTY_PER_ITEM}.`
      );
      return res.redirect(redirectBack);
    }

    if (newQty > product.stock) {
      req.flash(
        'error',
        `Cannot add more ${product.name}. Only ${product.stock} left in stock (limit: ${effectiveLimit}).`
      );
      return res.redirect(redirectBack);
    }

    if (existingItem) {
      existingItem.qty = newQty;
    } else {
      req.session.cart.push({
        productId: product._id.toString(),
        qty: requestedQty
      });
    }

    req.flash('success', `${product.name} added to cart`);
    return res.redirect(redirectBack);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
