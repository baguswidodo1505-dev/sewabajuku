const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  const passwordHash = await bcrypt.hash('password123', 10)

  // Akun demo penyewa
  const demoUser = await prisma.user.upsert({
    where: { email: 'penyewa@sewabajuku.test' },
    update: {},
    create: {
      name: 'Anisa Putri',
      email: 'penyewa@sewabajuku.test',
      password: passwordHash,
      role: 'PENYEWA',
      location: 'Jakarta Selatan',
      bio: 'Suka outfit tema Korea & formal event.',
      verified: true
    }
  })

  // Akun demo penyedia
  const providers = [
    { name: 'Rumah Sewa Anindita', email: 'anindita@sewabajuku.test', location: 'Jakarta Selatan', rating: 4.9 },
    { name: 'Kostum Nusantara', email: 'nusantara@sewabajuku.test', location: 'Bandung', rating: 4.8 },
    { name: 'CosplayHub ID', email: 'cosplayhub@sewabajuku.test', location: 'Depok', rating: 4.7 },
    { name: 'Griya Kebaya Ratri', email: 'ratri@sewabajuku.test', location: 'Jakarta Pusat', rating: 4.9 },
    { name: 'Formal Rent Studio', email: 'formalrent@sewabajuku.test', location: 'Tangerang', rating: 4.6 }
  ]

  const providerRecords = {}
  for (const p of providers) {
    const rec = await prisma.user.upsert({
      where: { email: p.email },
      update: {},
      create: {
        name: p.name,
        email: p.email,
        password: passwordHash,
        role: 'PENYEDIA',
        location: p.location,
        rating: p.rating,
        verified: true
      }
    })
    providerRecords[p.name] = rec
  }

  const img = (name) => `/assets/products/${name}`

  const products = [
    { name: 'Hanbok Pink Lace Elegant', image: img('hanbok-pink-lace.jpg'), category: 'adat', theme: 'Cultural Event', sizes: ['S', 'M', 'L'], color: 'Pink', location: 'Jakarta Selatan', providerName: 'Rumah Sewa Anindita', pricePerDay: 150000, packagePrice: 400000, deposit: 300000, description: 'Hanbok modern nuansa pink lembut dengan detail lace bordir dan aksen mutiara.', terms: 'Wajib dikembalikan kering & bersih.' },
    { name: 'Iron Spider Suit — Ultimate Edition', image: img('cosplay-iron-spider.jpg'), category: 'karakter', character: 'Iron Spider', theme: 'Cosplay', sizes: ['S', 'M', 'L', 'XL'], color: 'Merah-Hitam', location: 'Depok', providerName: 'CosplayHub ID', pricePerDay: 120000, packagePrice: 300000, deposit: 250000, description: 'Bodysuit Iron Spider dengan detail garis merah metalik.', terms: 'Gunakan alas kaki bersih saat fitting.' },
    { name: 'Angel Wings Costume Set — Oversized', image: img('cosplay-angel-wings.jpg'), category: 'cosplay', character: 'Angel', theme: 'Photoshoot', sizes: ['One Size'], color: 'Putih', location: 'Bandung', providerName: 'Kostum Nusantara', pricePerDay: 200000, packagePrice: 500000, deposit: 400000, description: 'Set sayap malaikat besar dengan detail bulu berlapis.', terms: 'Sayap rentan patah, hindari ruang sempit.' },
    { name: 'Pakaian Adat Bali — Pasangan Pengantin', image: img('adat-bali-couple.jpg'), category: 'adat', theme: 'Cultural Event', sizes: ['M', 'L'], color: 'Maroon-Emas', location: 'Jakarta Pusat', providerName: 'Griya Kebaya Ratri', pricePerDay: 350000, packagePrice: 900000, deposit: 750000, description: 'Set pakaian adat Bali lengkap untuk pasangan.', terms: 'Termasuk sesi fitting sebelum hari-H.' },
    { name: 'Jas Formal Hitam Slimfit', image: img('jas-formal-hitam.jpg'), category: 'jas', theme: 'Event Formal', sizes: ['M', 'L', 'XL'], color: 'Hitam', location: 'Tangerang', providerName: 'Formal Rent Studio', pricePerDay: 100000, packagePrice: 250000, deposit: 200000, description: 'Jas formal hitam potongan slimfit lengkap kemeja & dasi.', terms: 'Dry clean ditanggung penyedia.' },
    { name: 'Kostum Demon Slayer — Nezuko', image: img('cosplay-demon-slayer-set.jpg'), category: 'karakter', character: 'Nezuko Kamado', theme: 'Cosplay', sizes: ['S', 'M'], color: 'Pink-Hitam', location: 'Depok', providerName: 'CosplayHub ID', pricePerDay: 130000, packagePrice: 320000, deposit: 250000, description: 'Kostum Nezuko Kamado lengkap dengan kimono motif dan obi.', terms: 'Motif kain print, hindari setrika suhu tinggi.' },
    { name: 'Kebaya Maroon Modern + Hijab Set', image: img('kebaya-maroon-modern.jpg'), category: 'kebaya', theme: 'Event Formal', sizes: ['S', 'M', 'L'], color: 'Maroon', location: 'Jakarta Selatan', providerName: 'Rumah Sewa Anindita', pricePerDay: 145000, packagePrice: 380000, deposit: 300000, description: 'Kebaya modern maroon dengan detail lace mewah.', terms: 'Sudah termasuk pin/bros.' }
  ]

  for (const p of products) {
    const existing = await prisma.product.findFirst({ where: { name: p.name } })
    if (existing) continue
    await prisma.product.create({
      data: {
        name: p.name,
        images: [p.image],
        category: p.category,
        character: p.character || null,
        theme: p.theme,
        sizes: p.sizes,
        color: p.color,
        condition: 'Excellent',
        location: p.location,
        pricePerDay: p.pricePerDay,
        packagePrice: p.packagePrice,
        deposit: p.deposit,
        description: p.description,
        terms: p.terms,
        providerId: providerRecords[p.providerName].id
      }
    })
  }

  console.log('Seed selesai.')
  console.log('--- Akun Demo ---')
  console.log('Penyewa  : penyewa@sewabajuku.test / password123')
  console.log('Penyedia : anindita@sewabajuku.test / password123 (dan 4 penyedia lain, lihat kode seed.js)')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
