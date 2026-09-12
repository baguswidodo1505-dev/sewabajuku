export default function RatingStars({ rating, reviewCount, size = 'sm' }) {
  const textSize = size === 'lg' ? 'text-base' : 'text-xs'
  return (
    <span className={`inline-flex items-center gap-1 ${textSize} text-ink-700`}>
      <svg width={size === 'lg' ? 16 : 13} height={size === 'lg' ? 16 : 13} viewBox="0 0 20 20" fill="#C79A3F">
        <path d="M10 1.5l2.6 5.4 5.9.7-4.3 4.1 1.1 5.9L10 14.7l-5.3 2.9 1.1-5.9-4.3-4.1 5.9-.7L10 1.5z" />
      </svg>
      <span className="font-semibold text-ink-900">{rating.toFixed(1)}</span>
      {reviewCount != null && <span className="text-ink-300">({reviewCount})</span>}
    </span>
  )
}
