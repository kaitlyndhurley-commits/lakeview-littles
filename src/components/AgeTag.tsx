import type { AgeRange } from '@/data/types'

const AGE_CONFIG: Record<AgeRange, { label: string; bg: string; text: string }> = {
  infant:       { label: 'Infant 0–6m',   bg: 'bg-plum/15',    text: 'text-purple-700' },
  baby:         { label: 'Baby 6–12m',    bg: 'bg-teal/15',    text: 'text-teal-700' },
  toddler:      { label: 'Toddler 1–3',   bg: 'bg-coral/15',   text: 'text-red-600' },
  preschool:    { label: 'Preschool 3–5', bg: 'bg-sunny/25',   text: 'text-amber-700' },
  'school-age': { label: 'School Age 5+', bg: 'bg-mint/15',    text: 'text-emerald-700' },
  'all-ages':   { label: 'All Ages',      bg: 'bg-forest/10',  text: 'text-green-800' },
}

interface AgeTagProps {
  age: AgeRange
  size?: 'sm' | 'md'
}

export default function AgeTag({ age, size = 'sm' }: AgeTagProps) {
  const config = AGE_CONFIG[age]
  const sizeClasses = size === 'sm'
    ? 'text-xs px-2.5 py-1'
    : 'text-sm px-3 py-1.5'

  return (
    <span className={`inline-flex items-center rounded-full font-semibold ${sizeClasses} ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  )
}

export { AGE_CONFIG }
