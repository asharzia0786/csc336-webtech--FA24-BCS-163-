const express = require("express");
const Product = require("../models/Product");
const Order = require("../models/Order");
const requireAuth = require("../middleware/auth");

const router = express.Router();

const FREE_DELIVERY_THRESHOLD = 3000;
const DELIVERY_FEE = 200;

const SHIPPING_RULES = {
  name: /^[a-zA-Z\s'-]{2,60}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/,
  phone: /^(?:\+92[\s-]?|0)3\d{2}[\s-]?\d{7}$/,
  address: /^.{10,200}$/,
};

// POST /api/orders — protected route: creates an order tied to the logged-in user
router.post("/", requireAuth, async (req, res, next) => {
  try {
    const rawItems = req.body.items;
    const rawShipping = req.body.shipping;

    if (!Array.isArray(rawItems) || rawItems.length === 0) {
      return res.status(400).json({ error: "Your cart is empty. Add at least one product." });
    }

    if (!rawShipping || typeof rawShipping !== "object") {
      return res.status(400).json({ error: "Shipping details are required." });
    }

    const shipping = {
      name: typeof rawShipping.name === "string" ? rawShipping.name.trim() : "",
      email: typeof rawShipping.email === "string" ? rawShipping.email.trim().toLowerCase() : "",
      phone: typeof rawShipping.phone === "string" ? rawShipping.phone.trim() : "",
      address: typeof rawShipping.address === "string" ? rawShipping.address.trim() : "",
    };

    if (!SHIPPING_RULES.name.test(shipping.name)) {
      return res.status(400).json({ error: "Enter a valid full name (2–60 letters)." });
    }
    if (!SHIPPING_RULES.email.test(shipping.email)) {
      return res.status(400).json({ error: "Enter a valid email address." });
    }
    if (!SHIPPING_RULES.phone.test(shipping.phone)) {
      return res.status(400).json({ error: "Enter a valid phone number (e.g. 0300-1234567)." });
    }
    if (!SHIPPING_RULES.address.test(shipping.address)) {
      return res.status(400).json({ error: "Enter a complete delivery address (at least 10 characters)." });
    }

    // Aggregate quantities by product id so duplicate entries are combined safely
    const requestedMap = new Map();
    for (const entry of rawItems) {
      const id = typeof entry?.id === "string" ? entry.id.trim().toLowerCase() : "";
      const quantity = Number(entry?.quantity);

      if (!id || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        return res.status(400).json({ error: "Each cart item must have a valid id and integer quantity (1–99)." });
      }
      requestedMap.set(id, (requestedMap.get(id) || 0) + quantity);
    }

    // Look up authoritative prices from MongoDB (never trust client-sent prices)
    const productIds = Array.from(requestedMap.keys());
    const dbProducts = await Product.find({ id: { $in: productIds } });
    const productById = new Map(dbProducts.map((p) => [p.id, p]));

    const orderItems = [];
    let subtotal = 0;

    for (const [productId, quantity] of requestedMap.entries()) {
      const product = productById.get(productId);
      if (!product) {
        return res.status(404).json({ error: `Product '${productId}' no longer exists.` });
      }
      const lineTotal = product.price * quantity;
      subtotal += lineTotal;
      orderItems.push({
        product: product._id,
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        lineTotal,
      });
    }

    const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + deliveryFee;

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shipping,
      subtotal,
      deliveryFee,
      total,
      status: "placed",
    });

    res.status(201).json({
      message: "Order placed successfully.",
      order: order.toJSON(),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/orders — protected route: list orders placed by the logged-in user
router.get("/", requireAuth, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
