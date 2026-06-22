const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

// ============================================================
// POST /api/auth/voter-login
// Replaces: voter_login.php
// ============================================================
router.post('/voter-login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const [rows] = await db.execute(
      'SELECT id, name, password FROM voters WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'No voter found with this email.' });
    }

    const voter = rows[0];

    // PHP's password_hash() uses $2y$ prefix, but bcryptjs only understands $2a$/$2b$.
    // They are functionally identical, so we convert $2y$ → $2a$ before comparing.
    let storedHash = voter.password;
    if (storedHash.startsWith('$2y$')) {
      storedHash = '$2a$' + storedHash.slice(4);
    }

    // Verify password with bcrypt — same as: password_verify($pass, $hash)
    const isMatch = await bcrypt.compare(password, storedHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid password.' });
    }

    // Create JWT — replaces: $_SESSION['voter_id'] = $id; $_SESSION['voter_name'] = $name;
    const token = jwt.sign(
      { id: voter.id, name: voter.name, role: 'voter' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: { id: voter.id, name: voter.name, role: 'voter' }
    });
  } catch (err) {
    console.error('Voter login error:', err);
    res.status(500).json({ error: 'Server error. Please check database connection.' });
  }
});

// ============================================================
// POST /api/auth/voter-register
// Replaces: voter_register.php
// ============================================================
router.post('/voter-register', async (req, res) => {
  try {
    const { name, nid, email, password } = req.body;

    // Validate — same as: if ($name === "" || $nid === "" || ...)
    if (!name || !nid || !email || !password) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    // Check if NID or email already exists
    const [existing] = await db.execute(
      'SELECT id FROM voters WHERE nid = ? OR email = ?',
      [nid, email]
    );

    if (existing.length > 0) {
      return res.status(409).json({ error: 'NID or Email already registered.' });
    }

    // Hash password — same as: password_hash($pass, PASSWORD_BCRYPT)
    const hashed = await bcrypt.hash(password, 10);

    // Insert voter
    await db.execute(
      'INSERT INTO voters (name, nid, email, password) VALUES (?, ?, ?, ?)',
      [name, nid, email, hashed]
    );

    res.status(201).json({ message: 'Registration successful! Please login.' });
  } catch (err) {
    console.error('Voter register error:', err);
    res.status(500).json({ error: 'Server error. Please check database connection.' });
  }
});

// ============================================================
// Fallback admin account (works even when MySQL is down)
// Actual DB password is 'admin@2026'
// ============================================================
const FALLBACK_ADMIN = {
  id: 1,
  username: 'admin',
  password: 'admin@2026'
};

// ============================================================
// POST /api/auth/admin-login
// Replaces: admin_login.php + admin_login_action.php
// ============================================================
router.post('/admin-login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    // Try database first, fall back to hardcoded admin if DB is unavailable
    let admin = null;
    let fromDb = false;

    try {
      const [rows] = await db.execute(
        'SELECT id, password FROM admins WHERE username = ?',
        [username]
      );
      if (rows.length > 0) {
        admin = rows[0];
        fromDb = true;
      }
    } catch (dbErr) {
      console.warn('MySQL unavailable, using fallback admin:', dbErr.code || dbErr.message);
    }

    // If DB had no result, check fallback admin
    if (!admin) {
      if (username === FALLBACK_ADMIN.username && password === FALLBACK_ADMIN.password) {
        admin = { id: FALLBACK_ADMIN.id, password: FALLBACK_ADMIN.password };
      } else {
        return res.status(401).json({ error: 'Invalid credentials.' });
      }
    } else {
      // DB admin found — plain text compare (existing database stores plain text)
      if (password !== admin.password) {
        return res.status(401).json({ error: 'Invalid credentials.' });
      }
    }

    // Create JWT — replaces: $_SESSION['admin_id'] = $id;
    const token = jwt.sign(
      { id: admin.id, name: username, role: 'admin' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Admin login successful',
      token,
      user: { id: admin.id, name: username, role: 'admin' }
    });
  } catch (err) {
    console.error('Admin login error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
