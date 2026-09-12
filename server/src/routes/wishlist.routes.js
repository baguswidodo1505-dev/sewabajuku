const express = require('express')
const prisma = require('../lib/prisma')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()

router.get('/', requireAuth, async (req, res) => {
  const items = await prisma.wishlist.findMany({
    where: { userId: req.user.id },
    include: { product: true }
  })
  res.json(items.map((w) => w.product))
})

router.post('/:productId', requireAuth, async (req, res) => {
  try {
    const wish = await prisma.wishlist.create({
      data: { userId: req.user.id, productId: req.params.productId }
    })
    res.status(201).json(wish)
  } catch (err) {
    if (err.code === 'P2002') return res.status(409).json({ error: 'Sudah ada di wishlist' })
    console.error(err)
    res.status(500).json({ error: 'Gagal menambah wishlist' })
  }
})

router.delete('/:productId', requireAuth, async (req, res) => {
  await prisma.wishlist.deleteMany({
    where: { userId: req.user.id, productId: req.params.productId }
  })
  res.json({ success: true })
})

module.exports = router
