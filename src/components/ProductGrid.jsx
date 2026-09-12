import ProductCard from './ProductCard.jsx'

export default function ProductGrid({ products, badgeFor, cols = 'default' }) {
  const colClass = cols === 'default'
    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
    : cols

  if (!products.length) return null

  return (
    <div className={`grid ${colClass} gap-3 sm:gap-4`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} badge={badgeFor ? badgeFor(p) : undefined} />
      ))}
    </div>
  )
}
