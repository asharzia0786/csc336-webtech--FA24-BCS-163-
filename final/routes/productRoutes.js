const express = require('express');
const router = express.Router();

// Home page
router.get('/', (req, res) => {
  res.render('index');
});

// Product detail page (database lookup added in Task 3)
router.get('/products/:id', (req, res) => {
  res.render('product');
});

module.exports = router;
