const express = require('express')
const prisma = require('../lib/prisma')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()

// POST /api/reviews - buat review untuk booking yang sudah selesai
router.post('/', requireAuth, async (req, res) => {
  try {
    const { bookingId, rating, text, photo } = req.body
    if (!bookingId || !rating) return res.status(400).json({ error: 'Booking dan rating wajib diisi' })

    const booking = await prisma.booking.findUnique({ where: { id: bookingId } })
    if (!booking) return res.status(404).json({ error: 'Booking tidak ditemukan' })
    if (booking.userId !== req.user.id) return res.status(403).json({ error: 'Bukan booking milikmu' })
    if (booking.status !== 'SELESAI') return res.status(400).json({ error: 'Booking belum selesai' })

    const review = await prisma.review.create({
      data: {
        productId: booking.productId,
        userId: req.user.id,
        bookingId,
        rating: Number(rating),
        text,
        photo
      }
    })

    // Update rata-rata rating & jumlah review produk
    const agg = await prisma.review.aggregate({
      where: { productId: booking.productId },
      _avg: { rating: true },
      _count: { rating: true }
    })
    await prisma.product.update({
      where: { id: booking.productId },
      data: { rating: agg._avg.rating || 0, reviewCount: agg._count.rating }
    })

    res.status(201).json(review)
  } catch (err) {
    if (err.code === 'P2002') return res.status(409).json({ error: 'Booking ini sudah direview' })
    console.error(err)
    res.status(500).json({ error: 'Gagal membuat review' })
  }
})

module.exports = router
