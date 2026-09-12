const express = require('express')
const prisma = require('../lib/prisma')
const { requireAuth, requireRole } = require('../middleware/auth')

const router = express.Router()

// POST /api/requests - buat request pakaian baru
router.post('/', requireAuth, async (req, res) => {
  try {
    const { name, model, character, theme, size, color, location, neededDate, budget, description, referenceImage } = req.body
    if (!name || !location || !neededDate || !budget) {
      return res.status(400).json({ error: 'Data request belum lengkap' })
    }

    const request = await prisma.clothingRequest.create({
      data: {
        userId: req.user.id,
        name, model, character, theme, size, color, location,
        neededDate: new Date(neededDate),
        budget: Number(budget),
        description,
        referenceImage,
        status: 'MENCARI_PENYEDIA'
      }
    })
    res.status(201).json(request)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Gagal membuat request' })
  }
})

// GET /api/requests/mine - request milik penyewa yang login
router.get('/mine', requireAuth, async (req, res) => {
  const requests = await prisma.clothingRequest.findMany({
    where: { userId: req.user.id },
    include: { offers: { include: { provider: { select: { name: true } } } } },
    orderBy: { createdAt: 'desc' }
  })
  res.json(requests)
})

// GET /api/requests/incoming - request relevan untuk provider (semua request aktif, sederhana untuk prototype)
router.get('/incoming', requireAuth, requireRole('PENYEDIA'), async (req, res) => {
  const requests = await prisma.clothingRequest.findMany({
    where: { status: { in: ['MENCARI_PENYEDIA', 'PENAWARAN_MASUK'] } },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: 'desc' }
  })
  res.json(requests)
})

// POST /api/requests/:id/offers - provider mengirim penawaran
router.post('/:id/offers', requireAuth, requireRole('PENYEDIA'), async (req, res) => {
  const { price, message } = req.body
  const request = await prisma.clothingRequest.findUnique({ where: { id: req.params.id } })
  if (!request) return res.status(404).json({ error: 'Request tidak ditemukan' })

  const offer = await prisma.requestOffer.create({
    data: { requestId: request.id, providerId: req.user.id, price: Number(price), message }
  })

  await prisma.clothingRequest.update({
    where: { id: request.id },
    data: { status: 'PENAWARAN_MASUK' }
  })

  res.status(201).json(offer)
})

module.exports = router
