const express = require('express')
const prisma = require('../lib/prisma')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()

// GET /api/chat/conversations - daftar percakapan milik user yang login (baik sebagai penyewa maupun penyedia)
router.get('/conversations', requireAuth, async (req, res) => {
  const conversations = await prisma.conversation.findMany({
    where: { OR: [{ userId: req.user.id }, { providerId: req.user.id }] },
    include: {
      user: { select: { id: true, name: true } },
      provider: { select: { id: true, name: true } },
      messages: { orderBy: { createdAt: 'desc' }, take: 1 }
    },
    orderBy: { createdAt: 'desc' }
  })
  res.json(conversations)
})

// POST /api/chat/conversations - mulai percakapan baru dengan provider terkait produk tertentu
router.post('/conversations', requireAuth, async (req, res) => {
  const { providerId, productId } = req.body
  if (!providerId) return res.status(400).json({ error: 'providerId wajib diisi' })

  const existing = await prisma.conversation.findFirst({
    where: { userId: req.user.id, providerId, productId: productId || null }
  })
  if (existing) return res.json(existing)

  const conversation = await prisma.conversation.create({
    data: { userId: req.user.id, providerId, productId: productId || null }
  })
  res.status(201).json(conversation)
})

// GET /api/chat/conversations/:id/messages
router.get('/conversations/:id/messages', requireAuth, async (req, res) => {
  const conversation = await prisma.conversation.findUnique({ where: { id: req.params.id } })
  if (!conversation) return res.status(404).json({ error: 'Percakapan tidak ditemukan' })
  if (conversation.userId !== req.user.id && conversation.providerId !== req.user.id) {
    return res.status(403).json({ error: 'Bukan percakapanmu' })
  }

  const messages = await prisma.message.findMany({
    where: { conversationId: req.params.id },
    orderBy: { createdAt: 'asc' }
  })
  res.json(messages)
})

// POST /api/chat/conversations/:id/messages - kirim pesan baru
router.post('/conversations/:id/messages', requireAuth, async (req, res) => {
  const { text } = req.body
  if (!text || !text.trim()) return res.status(400).json({ error: 'Pesan tidak boleh kosong' })

  const conversation = await prisma.conversation.findUnique({ where: { id: req.params.id } })
  if (!conversation) return res.status(404).json({ error: 'Percakapan tidak ditemukan' })
  if (conversation.userId !== req.user.id && conversation.providerId !== req.user.id) {
    return res.status(403).json({ error: 'Bukan percakapanmu' })
  }

  const message = await prisma.message.create({
    data: { conversationId: conversation.id, senderId: req.user.id, text: text.trim() }
  })
  res.status(201).json(message)
})

module.exports = router
