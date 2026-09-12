const express = require('express')
const prisma = require('../lib/prisma')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()

// POST /api/bookings - buat booking baru (status awal: menunggu pembayaran)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { productId, size, rentDate, returnDate } = req.body
    if (!productId || !rentDate || !returnDate) {
      return res.status(400).json({ error: 'Data booking belum lengkap' })
    }

    const product = await prisma.product.findUnique({ where: { id: productId } })
    if (!product) return res.status(404).json({ error: 'Produk tidak ditemukan' })

    const start = new Date(rentDate)
    const end = new Date(returnDate)
    const days = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)))

    const rentalPrice = product.pricePerDay * days
    const serviceFee = Math.round(rentalPrice * 0.05)
    const deposit = product.deposit
    const total = rentalPrice + serviceFee + deposit

    const booking = await prisma.booking.create({
      data: {
        productId,
        userId: req.user.id,
        size,
        rentDate: start,
        returnDate: end,
        rentalPrice,
        deposit,
        serviceFee,
        total,
        status: 'MENUNGGU_PEMBAYARAN'
      },
      include: { product: true }
    })

    res.status(201).json(booking)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Gagal membuat booking' })
  }
})

// GET /api/bookings/mine - booking milik user yang login
router.get('/mine', requireAuth, async (req, res) => {
  const bookings = await prisma.booking.findMany({
    where: { userId: req.user.id },
    include: { product: true, review: true },
    orderBy: { createdAt: 'desc' }
  })
  res.json(bookings)
})

// GET /api/bookings/:id - detail booking (pemilik booking saja)
router.get('/:id', requireAuth, async (req, res) => {
  const booking = await prisma.booking.findUnique({
    where: { id: req.params.id },
    include: { product: true }
  })
  if (!booking) return res.status(404).json({ error: 'Booking tidak ditemukan' })
  if (booking.userId !== req.user.id) return res.status(403).json({ error: 'Bukan booking milikmu' })
  res.json(booking)
})

module.exports = router
