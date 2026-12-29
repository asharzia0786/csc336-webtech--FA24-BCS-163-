require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use('/', productRoutes);

// Catch-all 404 handler for unknown URLs
app.use((req, res) => {
  res.status(404).render('404', {
    pageTitle: 'Page not found | Brandless Store',
    heading: 'Page not found',
    message: 'The page you requested does not exist.'
  });
});

// Error-handling middleware (four parameters) registered last
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).render('500');
});

async function startServer() {
  if (!MONGO_URI) {
    console.error('MongoDB connection failed: MONGO_URI is missing in .env');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
}

startServer();
