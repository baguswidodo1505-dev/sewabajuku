export function formatPrice(value) {
  return `Rp${value.toLocaleString('id-ID')}`
}

export function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}
