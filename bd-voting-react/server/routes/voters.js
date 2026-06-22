const express = require('express');
const db = require('../db');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// ============================================================
// GET /api/voters
// Replaces: view_voters.php (Admin)
// ============================================================
router.get('/', requireAdmin, async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT id, name, nid, email, created_at FROM voters ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error('Fetch voters error:', err);
    res.status(500).json({ error: 'Failed to load voters. Please check database connection.' });
  }
});

// ============================================================
// DELETE /api/voters/:id
// Replaces: delete_voter.php (Admin)
// ============================================================
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM voters WHERE id = ?', [id]);
    res.json({ message: 'Voter deleted successfully.' });
  } catch (err) {
    console.error('Delete voter error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
