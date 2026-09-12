const jwt = require('jsonwebtoken')

function requireAuth(req, res, next) {
  const header = req.headers.authorization
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token tidak ditemukan' })
  }
  const token = header.split(' ')[1]
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.user = payload // { id, email, role }
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Token tidak valid atau kadaluarsa' })
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Akses ditolak untuk role ini' })
    }
    next()
  }
}

// Melampirkan user jika token ada, tapi tidak wajib (untuk endpoint publik yang butuh konteks user opsional)
function optionalAuth(req, _res, next) {
  const header = req.headers.authorization
  if (header && header.startsWith('Bearer ')) {
    try {
      req.user = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET)
    } catch (err) {
      // abaikan token invalid untuk endpoint optional
    }
  }
  next()
}

module.exports = { requireAuth, requireRole, optionalAuth }
