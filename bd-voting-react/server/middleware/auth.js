const jwt = require('jsonwebtoken');

// Secret key for JWT signing — in production use an env variable
const JWT_SECRET = 'bd_voting_secret_key_2026';

// Verify any valid token (admin or voter)
function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, role, name, iat, exp }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
}

// Only allow admin users
function requireAdmin(req, res, next) {
  verifyToken(req, res, () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required.' });
    }
    next();
  });
}

// Only allow voter users
function requireVoter(req, res, next) {
  verifyToken(req, res, () => {
    if (req.user.role !== 'voter') {
      return res.status(403).json({ error: 'Voter access required.' });
    }
    next();
  });
}

module.exports = { JWT_SECRET, verifyToken, requireAdmin, requireVoter };
