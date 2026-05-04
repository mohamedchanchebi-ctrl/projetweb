/**
 * ============================================
 *  Product API Routes
 * ============================================
 *  GET /api/products        — Get all products (optional ?category= filter)
 *  GET /api/products/:id    — Get a single product by ID
 */

const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

// Path to our products data file
const DATA_PATH = path.join(__dirname, '..', 'data', 'products.json');

/**
 * Helper: Read products from JSON file
 * @returns {Array} Array of product objects
 */
function getProducts() {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

// ── GET /api/products ──────────────────────────
// Returns all products. Supports ?category=Electronics (case-insensitive)
router.get('/', (req, res) => {
  try {
    let products = getProducts();

    // Filter by category if query param is provided
    const { category } = req.query;
    if (category && category.toLowerCase() !== 'all') {
      products = products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    res.json({ success: true, count: products.length, products });
  } catch (error) {
    console.error('Error reading products:', error);
    res.status(500).json({ success: false, message: 'Failed to load products' });
  }
});

// ── GET /api/products/:id ──────────────────────
// Returns a single product by its ID
router.get('/:id', (req, res) => {
  try {
    const products = getProducts();
    const product = products.find((p) => p.id === parseInt(req.params.id));

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, product });
  } catch (error) {
    console.error('Error reading product:', error);
    res.status(500).json({ success: false, message: 'Failed to load product' });
  }
});

module.exports = router;
