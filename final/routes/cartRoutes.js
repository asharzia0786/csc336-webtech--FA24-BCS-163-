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

    // Drop items whose products have been deleted from the database
    const existingCart = cart.filter((item) => productMap.has(item.productId));
    const removedCount = cart.length - existingCart.length;

    if (removedCount > 0) {
      req.session.cart = existingCart;
      res.locals.cartCount = existingCart.reduce((sum, item) => sum + item.qty, 0);
      const msg =
        removedCount === 1
          ? '1 item in your cart is no longer available and was removed.'
          : `${removedCount} items in your cart are no longer available and were removed.`;
      res.locals.flash.error.push(msg);
    }

    const items = existingCart.map((item) => {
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

// POST /cart/update/:id - Update item quantity (0 or less removes the item)
router.post('/update/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!Array.isArray(req.session.cart)) {
      req.session.cart = [];
      return res.redirect('/cart');
    }

    const item = req.session.cart.find((entry) => entry.productId === id);
    if (!item) {
      req.flash('error', 'Item not found in cart.');
      return res.redirect('/cart');
    }

    const newQty = parseInt(req.body.quantity, 10);
    if (Number.isNaN(newQty)) {
      req.flash('error', 'Please enter a valid quantity.');
      return res.redirect('/cart');
    }

    if (newQty <= 0) {
      req.session.cart = req.session.cart.filter((entry) => entry.productId !== id);
      req.flash('success', 'Item removed from cart.');
      return res.redirect('/cart');
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.session.cart = req.session.cart.filter((entry) => entry.productId !== id);
      req.flash('error', 'This product is no longer available and was removed.');
      return res.redirect('/cart');
    }

    const product = await Product.findById(id);
    if (!product) {
      req.session.cart = req.session.cart.filter((entry) => entry.productId !== id);
      req.flash('error', 'This product is no longer available and was removed.');
      return res.redirect('/cart');
    }

    if (newQty > MAX_QTY_PER_ITEM) {
      req.flash(
        'error',
        `Cannot update ${product.name}. Maximum allowed per product is ${MAX_QTY_PER_ITEM}.`
      );
      return res.redirect('/cart');
    }

    if (newQty > product.stock) {
      req.flash(
        'error',
        `Cannot update ${product.name}. Only ${product.stock} left in stock.`
      );
      return res.redirect('/cart');
    }

    item.qty = newQty;
    req.flash('success', `Updated ${product.name} quantity to ${newQty}.`);
    return res.redirect('/cart');
  } catch (err) {
    next(err);
  }
});

// POST /cart/remove/:id - Remove a single item from the cart
router.post('/remove/:id', (req, res) => {
  const { id } = req.params;
  if (Array.isArray(req.session.cart)) {
    req.session.cart = req.session.cart.filter((item) => item.productId !== id);
  }
  req.flash('success', 'Item removed from cart.');
  return res.redirect('/cart');
});

// POST /cart/clear - Empty the entire cart
router.post('/clear', (req, res) => {
  req.session.cart = [];
  req.flash('success', 'Cart cleared.');
  return res.redirect('/cart');
});

module.exports = router;
