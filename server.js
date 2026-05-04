/**
 * ============================================
 *  LUXE STORE — Express Server
 * ============================================
 *  Main entry point for the e-commerce backend.
 *  Serves static files, HTML pages, and API routes.
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────
// Parse JSON request bodies (for login/register)
app.use(express.json());

// Serve static assets (CSS, JS, images) from /public
app.use(express.static(path.join(__dirname, 'public')));

// ── API Routes ─────────────────────────────────
// Product routes: GET /api/products, GET /api/products/:id
const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);

// Auth routes: POST /api/auth/register, POST /api/auth/login
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// ── HTML Page Routes ───────────────────────────
// Serve HTML pages from the /views directory

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/shop', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'shop.html'));
});

app.get('/product', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'product.html'));
});

app.get('/cart', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'cart.html'));
});

app.get('/checkout', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'checkout.html'));
});

app.get('/auth', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'auth.html'));
});

// ── Start Server ───────────────────────────────
app.listen(PORT, () => {
  console.log(`✨ LUXE Store server running at http://localhost:${PORT}`);
});
