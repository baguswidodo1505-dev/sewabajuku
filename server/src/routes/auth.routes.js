const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const prisma = require('../lib/prisma')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
}

function sanitize(user) {
  const { password, ...rest } = user
  return rest
}

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Nama, email, dan password wajib diisi' })
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password minimal 6 karakter' })
    }

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return res.status(409).json({ error: 'Email sudah terdaftar' })
    }

    const hashed = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        role: role === 'PENYEDIA' ? 'PENYEDIA' : 'PENYEWA'
      }
    })

    const token = signToken(user)
    res.status(201).json({ token, user: sanitize(user) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Gagal membuat akun' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password) {
      return res.status(400).json({ error: 'Email dan password wajib diisi' })
    }

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return res.status(401).json({ error: 'Email atau password salah' })
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(401).json({ error: 'Email atau password salah' })
    }

    const token = signToken(user)
    res.json({ token, user: sanitize(user) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Gagal login' })
  }
})

router.get('/me', requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } })
  if (!user) return res.status(404).json({ error: 'User tidak ditemukan' })
  res.json(sanitize(user))
})

router.put('/me', requireAuth, async (req, res) => {
  const { name, phone, location, bio } = req.body
  const user = await prisma.user.update({
    where: { id: req.user.id },
    data: { name, phone, location, bio }
  })
  res.json(sanitize(user))
})

module.exports = router
