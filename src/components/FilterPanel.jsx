import { ChipGroup, Field } from './FormFields.jsx'
import { categories } from '../data/mockData'

const sizeOptions = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size']
const colorOptions = ['Hitam', 'Putih', 'Pink', 'Maroon', 'Hijau-Hitam', 'Merah-Hitam', 'Maroon-Emas']
const locationOptions = ['Jakarta Selatan', 'Jakarta Pusat', 'Bandung', 'Depok', 'Tangerang']

export default function FilterPanel({ filters, setFilters, onReset }) {
  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }))

  return (
    <div className="space-y-6">
      <Field label="Kategori">
        <ChipGroup
          options={categories.map((c) => c.name)}
          value={filters.category}
          onChange={(v) => update('category', v)}
        />
      </Field>

      <Field label="Ukuran">
        <ChipGroup options={sizeOptions} value={filters.sizes} onChange={(v) => update('sizes', v)} multi />
      </Field>

      <Field label="Warna">
        <ChipGroup options={colorOptions} value={filters.colors} onChange={(v) => update('colors', v)} multi />
      </Field>

      <Field label="Lokasi">
        <ChipGroup options={locationOptions} value={filters.location} onChange={(v) => update('location', v)} />
      </Field>

      <Field label={`Harga per hari: Rp${filters.maxPrice.toLocaleString('id-ID')}`}>
        <input
          type="range"
          min={50000}
          max={400000}
          step={10000}
          value={filters.maxPrice}
          onChange={(e) => update('maxPrice', Number(e.target.value))}
          className="w-full accent-primary-600"
        />
      </Field>

      <Field label="Rating Minimum">
        <ChipGroup
          options={['4.5+', '4.0+', 'Semua']}
          value={filters.rating}
          onChange={(v) => update('rating', v || 'Semua')}
        />
      </Field>

      <Field label="Ketersediaan">
        <ChipGroup
          options={['Tersedia Sekarang', 'Semua']}
          value={filters.availability}
          onChange={(v) => update('availability', v || 'Semua')}
        />
      </Field>

      <button type="button" onClick={onReset} className="text-sm font-semibold text-primary-600 hover:text-primary-700">
        Reset semua filter
      </button>
    </div>
  )
}
