require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')

const authRoutes = require('./routes/auth.routes')
const productRoutes = require('./routes/products.routes')
const bookingRoutes = require('./routes/bookings.routes')
const paymentRoutes = require('./routes/payments.routes')
const requestRoutes = require('./routes/requests.routes')
const wishlistRoutes = require('./routes/wishlist.routes')
const reviewRoutes = require('./routes/reviews.routes')
const chatRoutes = require('./routes/chat.routes')
const uploadRoutes = require('./routes/upload.routes')

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')))

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/requests', requestRoutes)
app.use('/api/wishlist', wishlistRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/uploads', uploadRoutes)

app.use((req, res) => res.status(404).json({ error: 'Endpoint tidak ditemukan' }))

// Error handler terakhir agar server tidak crash saat ada error tak terduga
app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Terjadi kesalahan pada server' })
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`SewaBajuku API berjalan di http://localhost:${PORT}`)
})
