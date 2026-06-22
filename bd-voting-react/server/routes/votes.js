const express = require('express');
const db = require('../db');
const { requireAdmin, requireVoter, verifyToken } = require('../middleware/auth');

const router = express.Router();

// ============================================================
// POST /api/votes
// Replaces: vote.php (Voter)
// ============================================================
router.post('/', requireVoter, async (req, res) => {
  try {
    const { candidate_id, election_id } = req.body;
    const voter_id = req.user.id; // From JWT

    if (!candidate_id || !election_id) {
      return res.status(400).json({ error: 'Candidate and Election are required.' });
    }

    // Check if already voted - same as checkVote in vote.php
    const [existing] = await db.execute(
      'SELECT id FROM votes WHERE voter_id = ? AND election_id = ?',
      [voter_id, election_id]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: 'You have already voted in this election!' });
    }

    // Insert vote - same as insert sql in vote.php
    await db.execute(
      'INSERT INTO votes (voter_id, candidate_id, election_id) VALUES (?, ?, ?)',
      [voter_id, candidate_id, election_id]
    );

    res.status(201).json({ message: 'Vote submitted successfully!' });
  } catch (err) {
    console.error('Submit vote error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ============================================================
// GET /api/votes/check/:electionId
// Checks if the logged in voter has already voted in this election
// ============================================================
router.get('/check/:electionId', requireVoter, async (req, res) => {
  try {
    const { electionId } = req.params;
    const voter_id = req.user.id;

    const [existing] = await db.execute(
      'SELECT id FROM votes WHERE voter_id = ? AND election_id = ?',
      [voter_id, electionId]
    );

    res.json({ hasVoted: existing.length > 0 });
  } catch (err) {
    console.error('Check vote error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ============================================================
// GET /api/votes/results
// Replaces: view_results.php (Admin)
// ============================================================
router.get('/results', requireAdmin, async (req, res) => {
  try {
    const query = `
      SELECT e.title AS election, c.name AS candidate, COUNT(v.id) AS votes
      FROM candidates c
      JOIN elections e ON e.id=c.election_id
      LEFT JOIN votes v ON v.candidate_id=c.id
      GROUP BY c.id
      ORDER BY e.id DESC, votes DESC
    `;
    const [rows] = await db.execute(query);
    res.json(rows);
  } catch (err) {
    console.error('Fetch results error:', err);
    res.status(500).json({ error: 'Failed to load results. Please check database connection.' });
  }
});

// ============================================================
// POST /api/votes/reset
// Replaces: reset_votes.php (Admin)
// ============================================================
router.post('/reset', requireAdmin, async (req, res) => {
  try {
    await db.execute('TRUNCATE TABLE votes');
    res.json({ message: 'All votes have been reset.' });
  } catch (err) {
    console.error('Reset votes error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
