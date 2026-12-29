// Custom middleware to expose cart count and flash messages to all EJS views
function viewLocals(req, res, next) {
  const cart = Array.isArray(req.session && req.session.cart) ? req.session.cart : [];
  res.locals.cartCount = cart.reduce((total, item) => total + (item.qty || 0), 0);
  res.locals.flash = {
    success: req.flash('success'),
    error: req.flash('error')
  };
  next();
}

module.exports = viewLocals;
