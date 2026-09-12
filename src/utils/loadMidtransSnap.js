// Midtrans Snap.js WAJIB dimuat dari domain Midtrans (CDN mereka) agar popup
// pembayaran resmi bisa muncul — ini satu-satunya skrip eksternal di seluruh
// aplikasi, dan hanya dimuat saat pengguna benar-benar membuka halaman pembayaran.
const SNAP_SRC_SANDBOX = 'https://app.sandbox.midtrans.com/snap/snap.js'
const SNAP_SRC_PRODUCTION = 'https://app.midtrans.com/snap/snap.js'

let loadingPromise = null

export function loadMidtransSnap(clientKey, isProduction = false) {
  if (window.snap) return Promise.resolve(window.snap)
  if (loadingPromise) return loadingPromise

  loadingPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = isProduction ? SNAP_SRC_PRODUCTION : SNAP_SRC_SANDBOX
    script.setAttribute('data-client-key', clientKey)
    script.onload = () => resolve(window.snap)
    script.onerror = () => reject(new Error('Gagal memuat Midtrans Snap. Cek koneksi internet kamu.'))
    document.body.appendChild(script)
  })

  return loadingPromise
}
