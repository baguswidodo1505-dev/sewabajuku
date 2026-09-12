const express = require('express')
const multer = require('multer')
const path = require('path')
const crypto = require('crypto')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, path.join(__dirname, '..', '..', 'uploads')),
  filename: (_req, file, cb) => {
    const unique = crypto.randomBytes(8).toString('hex')
    const ext = path.extname(file.originalname) || '.jpg'
    cb(null, `${Date.now()}-${unique}${ext}`)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // maks 5MB per file
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Hanya file gambar yang diperbolehkan'))
    }
    cb(null, true)
  }
})

// POST /api/uploads - upload satu atau beberapa foto produk (provider saja)
router.post('/', requireAuth, requireRole('PENYEDIA'), upload.array('images', 6), (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`
  const urls = (req.files || []).map((f) => `${baseUrl}/uploads/${f.filename}`)
  res.json({ urls })
})

module.exports = router
