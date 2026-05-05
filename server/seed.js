const bcrypt = require('bcryptjs');
const { pool, initDB } = require('./db');
require('dotenv').config();

const products = [
  { name: 'Shadow Warrior Oversized Tee', price: 600, original_price: 850, category: 'Mens', image: '/images/product1.png', rating: 4.8, badge: 'HOT', badge_color: '#ff2d95' },
  { name: 'Cyber Kanji Hoodie', price: 650, original_price: 900, category: 'Mens', image: '/images/product2.png', rating: 4.9, badge: 'NEW', badge_color: '#00f0ff' },
  { name: 'Neon Spirit Backpack', price: 700, original_price: null, category: 'Bags', image: '/images/product3.png', rating: 4.7, badge: 'TRENDING', badge_color: '#b829dd' },
  { name: 'Demon Slayer Wallet', price: 650, original_price: null, category: 'Wallets', image: '/images/product4.png', rating: 4.6, badge: null, badge_color: null },
  { name: 'Sakura Dream Crop Tee', price: 600, original_price: 800, category: 'Womens', image: '/images/product5.png', rating: 4.9, badge: 'SALE', badge_color: '#39ff14' },
  { name: 'Tokyo Drift Crossbody Bag', price: 700, original_price: null, category: 'Bags', image: '/images/product6.png', rating: 4.5, badge: 'LIMITED', badge_color: '#ff2d95' },
];

const ADMIN_EMAIL = 'rayhanarafat2026anime@gmail.com';
const ADMIN_PASSWORD = 'print("logofanime")';

const seed = async () => {
  try {
    console.log('Initializing database...');
    await initDB();

    // Check if products already exist
    const existing = await pool.query('SELECT COUNT(*) FROM products');
    if (parseInt(existing.rows[0].count) > 0) {
      console.log('Products already exist. Skipping product seed.');
    } else {
      console.log('Seeding products...');
      for (const p of products) {
        await pool.query(
          'INSERT INTO products (name, price, original_price, category, image, rating, badge, badge_color) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)',
          [p.name, p.price, p.original_price, p.category, p.image, p.rating, p.badge, p.badge_color]
        );
      }
      console.log(products.length + ' products seeded.');
    }

    // Create admin user
    const adminExists = await pool.query('SELECT COUNT(*) FROM admin_users WHERE email = $1', [ADMIN_EMAIL]);
    if (parseInt(adminExists.rows[0].count) > 0) {
      console.log('Admin user already exists. Skipping.');
    } else {
      console.log('Creating admin user...');
      const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
      await pool.query('INSERT INTO admin_users (email, password) VALUES ($1, $2)', [ADMIN_EMAIL, hashedPassword]);
      console.log('Admin user created: ' + ADMIN_EMAIL);
    }

    console.log('Seed completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
};

seed();
