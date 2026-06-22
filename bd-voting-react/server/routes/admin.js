const express = require('express');
const db = require('../db');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// ============================================================
// GET /api/admin/stats
// Replaces: Dashboard stats queries in admin_home.php (Admin)
// ============================================================
router.get('/stats', requireAdmin, async (req, res) => {
  try {
    const [voters] = await db.execute('SELECT COUNT(*) AS total FROM voters');
    const [elections] = await db.execute('SELECT COUNT(*) AS total FROM elections');
    const [votes] = await db.execute('SELECT COUNT(*) AS total FROM votes');

    const stats = {
      totalVoters: voters[0].total,
      totalElections: elections[0].total,
      totalVotes: votes[0].total
    };
    
    res.json(stats);
  } catch (err) {
    console.error('Fetch admin stats error:', err);
    res.status(500).json({ error: 'Failed to load dashboard stats. Please check database connection.' });
  }
});

module.exports = router;
