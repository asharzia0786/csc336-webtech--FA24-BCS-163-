require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const requestLogger = require('./middleware/requestLogger');
const viewLocals = require('./middleware/viewLocals');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;
const SESSION_SECRET = process.env.SESSION_SECRET;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Log every request once the response has finished
app.use(requestLogger);

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Session and flash setup
app.use(
  session({
    secret: SESSION_SECRET || 'fallback-dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 1000 // 1 hour
    }
  })
);
app.use(flash());

// Expose cartCount and flash messages to every rendered view
app.use(viewLocals);

// Routes
app.use('/', productRoutes);
app.use('/cart', cartRoutes);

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
