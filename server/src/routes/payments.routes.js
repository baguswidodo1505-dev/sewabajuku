const express = require('express')
const crypto = require('crypto')
const prisma = require('../lib/prisma')
const { requireAuth } = require('../middleware/auth')
const { snap } = require('../lib/midtrans')

const router = express.Router()

// POST /api/payments/create - buat transaksi Midtrans Snap untuk booking tertentu
router.post('/create', requireAuth, async (req, res) => {
  try {
    const { bookingId } = req.body
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { product: true, user: true }
    })
    if (!booking) return res.status(404).json({ error: 'Booking tidak ditemukan' })
    if (booking.userId !== req.user.id) return res.status(403).json({ error: 'Bukan booking milikmu' })
    if (booking.status !== 'MENUNGGU_PEMBAYARAN') {
      return res.status(400).json({ error: 'Booking ini sudah diproses sebelumnya' })
    }

    // order_id Midtrans harus unik — gabungkan booking id + timestamp
    const orderId = `SBK-${booking.id}-${Date.now()}`

    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: booking.total
      },
      customer_details: {
        first_name: booking.user.name,
        email: booking.user.email
      },
      item_details: [
        {
          id: booking.productId,
          price: booking.rentalPrice,
          quantity: 1,
          name: booking.product.name.slice(0, 50)
        },
        {
          id: 'deposit',
          price: booking.deposit,
          quantity: 1,
          name: 'Deposit (dikembalikan)'
        },
        {
          id: 'service-fee',
          price: booking.serviceFee,
          quantity: 1,
          name: 'Biaya layanan'
        }
      ]
    }

    const transaction = await snap.createTransaction(parameter)

    await prisma.booking.update({
      where: { id: booking.id },
      data: { midtransOrderId: orderId }
    })

    res.json({
      token: transaction.token,
      redirectUrl: transaction.redirect_url,
      clientKey: process.env.MIDTRANS_CLIENT_KEY
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Gagal membuat transaksi pembayaran' })
  }
})

// POST /api/payments/notification - webhook dari Midtrans (server-to-server)
// Daftarkan URL publik endpoint ini di dashboard Midtrans > Settings > Configuration > Payment Notification URL
router.post('/notification', async (req, res) => {
  try {
    const {
      order_id: orderId,
      status_code: statusCode,
      gross_amount: grossAmount,
      signature_key: signatureKey,
      transaction_status: transactionStatus,
      fraud_status: fraudStatus
    } = req.body

    // Verifikasi signature agar notifikasi benar-benar dari Midtrans
    const expectedSignature = crypto
      .createHash('sha512')
      .update(orderId + statusCode + grossAmount + process.env.MIDTRANS_SERVER_KEY)
      .digest('hex')

    if (expectedSignature !== signatureKey) {
      return res.status(403).json({ error: 'Signature tidak valid' })
    }

    const booking = await prisma.booking.findUnique({ where: { midtransOrderId: orderId } })
    if (!booking) return res.status(404).json({ error: 'Booking untuk order ini tidak ditemukan' })

    let newStatus = booking.status
    if (transactionStatus === 'capture' || transactionStatus === 'settlement') {
      newStatus = fraudStatus === 'accept' || !fraudStatus ? 'AKAN_DATANG' : 'MENUNGGU_KONFIRMASI'
    } else if (transactionStatus === 'pending') {
      newStatus = 'MENUNGGU_PEMBAYARAN'
    } else if (['deny', 'cancel', 'expire'].includes(transactionStatus)) {
      newStatus = 'DIBATALKAN'
    }

    await prisma.booking.update({ where: { id: booking.id }, data: { status: newStatus } })

    res.json({ received: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Gagal memproses notifikasi pembayaran' })
  }
})

// GET /api/payments/status/:bookingId - cek status booking terbaru (untuk polling dari frontend setelah popup Snap ditutup)
router.get('/status/:bookingId', requireAuth, async (req, res) => {
  const booking = await prisma.booking.findUnique({ where: { id: req.params.bookingId } })
  if (!booking) return res.status(404).json({ error: 'Booking tidak ditemukan' })
  if (booking.userId !== req.user.id) return res.status(403).json({ error: 'Bukan booking milikmu' })
  res.json({ status: booking.status })
})

// POST /api/payments/confirm-client - FALLBACK untuk development lokal.
// Midtrans mengirim notifikasi webhook ke URL PUBLIK (lihat /notification di atas), sehingga
// tidak bisa menjangkau localhost tanpa tunnel (contoh: ngrok). Endpoint ini dipanggil dari
// frontend saat callback onSuccess/onPending Snap.js terjadi, supaya status booking tetap
// ter-update saat development. Untuk PRODUCTION, andalkan webhook /notification sebagai
// sumber kebenaran (source of truth) karena endpoint ini bisa dimanipulasi dari sisi client.
router.post('/confirm-client', requireAuth, async (req, res) => {
  const { bookingId, transactionStatus } = req.body
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } })
  if (!booking) return res.status(404).json({ error: 'Booking tidak ditemukan' })
  if (booking.userId !== req.user.id) return res.status(403).json({ error: 'Bukan booking milikmu' })

  let newStatus = booking.status
  if (['capture', 'settlement'].includes(transactionStatus)) newStatus = 'AKAN_DATANG'
  else if (transactionStatus === 'pending') newStatus = 'MENUNGGU_PEMBAYARAN'
  else if (['deny', 'cancel', 'expire'].includes(transactionStatus)) newStatus = 'DIBATALKAN'

  const updated = await prisma.booking.update({ where: { id: bookingId }, data: { status: newStatus } })
  res.json(updated)
})

module.exports = router
