const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../db');
const { requireAdmin, verifyToken } = require('../middleware/auth');

const router = express.Router();

// Configure Multer for File Uploads (Replaces PHP $_FILES and move_uploaded_file)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Unique name using timestamp (Matches PHP: time() . "_" . basename(...))
    const uniqueName = Date.now() + '_' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// ============================================================
// GET /api/candidates
// Replaces: Query in add_candidate.php (Admin - All candidates with election title)
// ============================================================
router.get('/', requireAdmin, async (req, res) => {
  try {
    const query = `
      SELECT c.id, c.name, c.logo, e.title as election_title
      FROM candidates c 
      JOIN elections e ON e.id = c.election_id 
      ORDER BY c.id DESC
    `;
    const [rows] = await db.execute(query);
    res.json(rows);
  } catch (err) {
    console.error('Fetch candidates error:', err);
    res.status(500).json({ error: 'Failed to load candidates. Please check database connection.' });
  }
});

// ============================================================
// GET /api/candidates/election/:electionId
// Replaces: view_candidates.php & dashboard.php candidates query
// ============================================================
router.get('/election/:electionId', verifyToken, async (req, res) => {
  const { electionId } = req.params;
  try {
    const [rows] = await db.execute('SELECT * FROM candidates WHERE election_id = ?', [electionId]);
    res.json(rows);
  } catch (err) {
    console.error('Fetch candidates for election error:', err);
    res.status(500).json({ error: 'Failed to load candidates. Please check database connection.' });
  }
});

// ============================================================
// POST /api/candidates
// Replaces: candidate_save.php (Admin - Add Candidate with Logo Upload)
// ============================================================
router.post('/', requireAdmin, upload.single('logo'), async (req, res) => {
  try {
    const { name, election_id } = req.body;
    let logoName = "";

    if (!name || !election_id) {
      return res.status(400).json({ error: 'Name and election ID are required.' });
    }

    if (req.file) {
      logoName = req.file.filename;
    }

    await db.execute(
      'INSERT INTO candidates (name, election_id, logo) VALUES (?, ?, ?)',
      [name, election_id, logoName]
    );

    res.status(201).json({ message: 'Candidate added successfully.' });
  } catch (err) {
    console.error('Add candidate error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
