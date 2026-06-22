const express = require('express');
const db = require('../db');
const { requireAdmin, verifyToken } = require('../middleware/auth');

const router = express.Router();

// ============================================================
// GET /api/elections
// Replaces: view_elections.php (Admin)
// ============================================================
router.get('/', requireAdmin, async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM elections ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error('Fetch elections error:', err);
    res.status(500).json({ error: 'Failed to load elections. Please check database connection.' });
  }
});

// ============================================================
// GET /api/elections/current
// Replaces: dashboard.php query (Voter)
// ============================================================
router.get('/current', verifyToken, async (req, res) => {
  try {
    // Current date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    
    const [rows] = await db.execute(
      'SELECT * FROM elections WHERE start_date <= ? AND end_date >= ? AND status = "active" LIMIT 1',
      [today, today]
    );

    if (rows.length === 0) {
      return res.json(null); // No active election
    }

    res.json(rows[0]);
  } catch (err) {
    console.error('Fetch current election error:', err);
    res.status(500).json({ error: 'Failed to load current election. Please check database connection.' });
  }
});

// ============================================================
// GET /api/elections/:id
// Replaces: edit_election.php SELECT query (Admin)
// ============================================================
router.get('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.execute('SELECT * FROM elections WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Election not found.' });
    }
    
    res.json(rows[0]);
  } catch (err) {
    console.error('Fetch election error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ============================================================
// POST /api/elections
// Replaces: election_save.php (Admin)
// ============================================================
router.post('/', requireAdmin, async (req, res) => {
  try {
    const { title, start_date, end_date, status } = req.body;
    
    if (!title || !start_date || !end_date) {
      return res.status(400).json({ error: 'Title and dates are required.' });
    }

    const finalStatus = status || 'inactive';

    await db.execute(
      'INSERT INTO elections (title, start_date, end_date, status) VALUES (?, ?, ?, ?)',
      [title, start_date, end_date, finalStatus]
    );

    res.status(201).json({ message: 'Election created successfully.' });
  } catch (err) {
    console.error('Create election error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ============================================================
// PUT /api/elections/:id
// Replaces: election_update.php (Admin)
// ============================================================
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, start_date, end_date, status } = req.body;

    if (!title || !start_date || !end_date) {
      return res.status(400).json({ error: 'Title and dates are required.' });
    }

    await db.execute(
      'UPDATE elections SET title = ?, start_date = ?, end_date = ?, status = ? WHERE id = ?',
      [title, start_date, end_date, status, id]
    );

    res.json({ message: 'Election updated successfully.' });
  } catch (err) {
    console.error('Update election error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ============================================================
// DELETE /api/elections/:id
// Replaces: delete_election.php (Admin)
// ============================================================
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM elections WHERE id = ?', [id]);
    res.json({ message: 'Election deleted successfully.' });
  } catch (err) {
    console.error('Delete election error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
