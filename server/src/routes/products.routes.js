const express = require('express')
const prisma = require('../lib/prisma')
const { requireAuth, requireRole, optionalAuth } = require('../middleware/auth')

const router = express.Router()

// GET /api/products - listing publik dengan filter & sorting
router.get('/', async (req, res) => {
  try {
    const {
      q, category, location, sizes, colors, maxPrice, minRating, sort,
      page = 1, limit = 20
    } = req.query

    const where = { isActive: true }

    if (q) {
      where.OR = [
        { name: { contains: q, mode: 'insensitive' } },
        { character: { contains: q, mode: 'insensitive' } },
        { theme: { contains: q, mode: 'insensitive' } }
      ]
    }
    if (category) where.category = category
    if (location) where.location = location
    if (sizes) where.sizes = { hasSome: sizes.split(',') }
    if (colors) where.color = { in: colors.split(',') }
    if (maxPrice) where.pricePerDay = { lte: Number(maxPrice) }
    if (minRating) where.rating = { gte: Number(minRating) }

    let orderBy = { createdAt: 'desc' }
    if (sort === 'harga-rendah') orderBy = { pricePerDay: 'asc' }
    if (sort === 'harga-tinggi') orderBy = { pricePerDay: 'desc' }
    if (sort === 'rating') orderBy = { rating: 'desc' }
    if (sort === 'terbaru') orderBy = { createdAt: 'desc' }

    const skip = (Number(page) - 1) * Number(limit)

    const [items, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: Number(limit),
        include: { provider: { select: { id: true, name: true, location: true, rating: true, verified: true } } }
      }),
      prisma.product.count({ where })
    ])

    res.json({ items, total, page: Number(page), limit: Number(limit) })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Gagal mengambil daftar produk' })
  }
})

// GET /api/products/:id - detail produk publik
router.get('/:id', async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id },
    include: {
      provider: { select: { id: true, name: true, location: true, rating: true, verified: true } },
      reviews: { include: { user: { select: { name: true } } }, orderBy: { createdAt: 'desc' } }
    }
  })
  if (!product) return res.status(404).json({ error: 'Produk tidak ditemukan' })
  res.json(product)
})

// GET /api/products/mine/list - produk milik provider yang login
router.get('/mine/list', requireAuth, requireRole('PENYEDIA'), async (req, res) => {
  const items = await prisma.product.findMany({
    where: { providerId: req.user.id },
    orderBy: { createdAt: 'desc' }
  })
  res.json(items)
})

// POST /api/products - buat produk baru (provider)
router.post('/', requireAuth, requireRole('PENYEDIA'), async (req, res) => {
  try {
    const {
      name, images, category, model, character, theme, sizes, color,
      condition, location, pricePerDay, packagePrice, deposit, description, terms
    } = req.body

    if (!name || !category || !location || !pricePerDay || !deposit) {
      return res.status(400).json({ error: 'Field wajib belum lengkap' })
    }

    const product = await prisma.product.create({
      data: {
        name,
        images: images || [],
        category,
        model,
        character,
        theme,
        sizes: sizes || [],
        color,
        condition: condition || 'Excellent',
        location,
        pricePerDay: Number(pricePerDay),
        packagePrice: packagePrice ? Number(packagePrice) : null,
        deposit: Number(deposit),
        description,
        terms,
        providerId: req.user.id
      }
    })
    res.status(201).json(product)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Gagal membuat produk' })
  }
})

// PUT /api/products/:id - update produk (hanya pemilik)
router.put('/:id', requireAuth, requireRole('PENYEDIA'), async (req, res) => {
  const existing = await prisma.product.findUnique({ where: { id: req.params.id } })
  if (!existing) return res.status(404).json({ error: 'Produk tidak ditemukan' })
  if (existing.providerId !== req.user.id) return res.status(403).json({ error: 'Bukan produk milikmu' })

  const updated = await prisma.product.update({
    where: { id: req.params.id },
    data: req.body
  })
  res.json(updated)
})

// DELETE /api/products/:id - hapus produk (hanya pemilik)
router.delete('/:id', requireAuth, requireRole('PENYEDIA'), async (req, res) => {
  const existing = await prisma.product.findUnique({ where: { id: req.params.id } })
  if (!existing) return res.status(404).json({ error: 'Produk tidak ditemukan' })
  if (existing.providerId !== req.user.id) return res.status(403).json({ error: 'Bukan produk milikmu' })

  await prisma.product.delete({ where: { id: req.params.id } })
  res.json({ success: true })
})

module.exports = router
