const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

// ── Middleware ──────────────────────────────────────────────
// Enable CORS for React dev server (Vite runs on port 5173 or 5174)
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

// Parse JSON request bodies (replaces PHP's $_POST for JSON data)
app.use(express.json());

// Parse URL-encoded form data (replaces PHP's $_POST for form submissions)
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files as static (replaces Apache serving /uploads/ directory)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ── Routes ─────────────────────────────────────────────────
// Auth routes (login, register) — Phase 1
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Elections routes — Phase 2
const electionsRoutes = require('./routes/elections');
app.use('/api/elections', electionsRoutes);

// Candidates routes — Phase 2
const candidatesRoutes = require('./routes/candidates');
app.use('/api/candidates', candidatesRoutes);

// Voters routes — Phase 3
const votersRoutes = require('./routes/voters');
app.use('/api/voters', votersRoutes);

// Votes routes — Phase 3
const votesRoutes = require('./routes/votes');
app.use('/api/votes', votesRoutes);

// Admin stats routes — Phase 3
const adminRoutes = require('./routes/admin');
app.use('/api/admin', adminRoutes);

// ── Health check ───────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'BD Voting API is running' });
});

// ── Start server ───────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅ BD Voting API Server running on http://localhost:${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Auth endpoints:`);
  console.log(`   POST http://localhost:${PORT}/api/auth/voter-login`);
  console.log(`   POST http://localhost:${PORT}/api/auth/voter-register`);
  console.log(`   POST http://localhost:${PORT}/api/auth/admin-login\n`);
});
