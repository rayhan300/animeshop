const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { pool } = require('./db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'anime-fashion-corner-secret-2026';

// File upload config
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + Math.random().toString(36).substring(2, 8) + ext);
  },
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// Auth middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// ==================== AUTH ====================

// Admin login
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query('SELECT * FROM admin_users WHERE email = $1', [email]);
    if (result.rows.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, email: user.email });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Verify token
router.get('/auth/verify', authMiddleware, (req, res) => {
  res.json({ valid: true, email: req.admin.email });
});

// ==================== PRODUCTS ====================

// Get all products
router.get('/products', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get products by category
router.get('/products/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const result = await pool.query('SELECT * FROM products WHERE category = $1 ORDER BY created_at DESC', [category]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get single product
router.get('/products/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Create product
router.post('/products', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { name, price, original_price, category, rating, badge, badge_color } = req.body;
    let image = req.body.image || null;
    if (req.file) image = '/uploads/' + req.file.filename;
    const result = await pool.query(
      'INSERT INTO products (name, price, original_price, category, image, rating, badge, badge_color) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *',
      [name, price, original_price || null, category, image, rating || 4.5, badge || null, badge_color || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// Update product
router.put('/products/:id', authMiddleware, upload.single('image'), async (req, res) => {
  try {
    const { name, price, original_price, category, rating, badge, badge_color } = req.body;
    let image = req.body.image;
    if (req.file) image = '/uploads/' + req.file.filename;
    const result = await pool.query(
      'UPDATE products SET name=$1, price=$2, original_price=$3, category=$4, image=COALESCE($5,image), rating=$6, badge=$7, badge_color=$8, updated_at=NOW() WHERE id=$9 RETURNING *',
      [name, price, original_price || null, category, image, rating || 4.5, badge || null, badge_color || null, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete product
router.delete('/products/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted', product: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// ==================== ORDERS ====================

// Save order
router.post('/orders', async (req, res) => {
  try {
    const { customer_name, customer_phone, items, total } = req.body;
    const result = await pool.query(
      'INSERT INTO orders (customer_name, customer_phone, items, total) VALUES ($1,$2,$3,$4) RETURNING *',
      [customer_name || 'Guest', customer_phone || '', JSON.stringify(items), total]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save order' });
  }
});

// Get all orders (admin)
router.get('/orders', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// ==================== IMAGE UPLOAD ====================

router.post('/upload', authMiddleware, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.json({ url: '/uploads/' + req.file.filename });
});

module.exports = router;
