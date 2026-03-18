import type { Resource } from '@/data/types'
import AgeTag from './AgeTag'

const CATEGORY_CONFIG: Record<string, { label: string; accent: string }> = {
  'classes-activities':    { label: 'Classes & Activities',   accent: 'bg-coral' },
  'birthday-venues':       { label: 'Birthday Venues',        accent: 'bg-plum' },
  'pediatricians-health':  { label: 'Pediatricians & Health', accent: 'bg-teal' },
  'playgrounds-parks':     { label: 'Playgrounds & Parks',    accent: 'bg-mint' },
  'baby-gear':             { label: 'Baby Gear & Shopping',   accent: 'bg-sunny' },
  'restaurants-cafes':     { label: 'Restaurants & Cafes',   accent: 'bg-orange-400' },
  'childcare':             { label: 'Childcare',              accent: 'bg-blue-400' },
}

interface ResourceCardProps {
  resource: Resource
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const config = CATEGORY_CONFIG[resource.category] ?? { label: resource.category, accent: 'bg-gray-400' }

  return (
    <div className="bg-white rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-border-subtle">
      {/* Accent bar */}
      <div className={`h-1.5 w-full ${config.accent}`} />

      <div className="p-6 flex flex-col gap-4">
        {/* Name + neighborhood */}
        <div>
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-1">
            {resource.neighborhood}
          </p>
          <h3 className="font-display font-bold text-ink text-lg leading-snug">
            {resource.name}
          </h3>
        </div>

        {/* Description */}
        <p className="text-ink/70 text-sm leading-relaxed line-clamp-3 flex-1">
          {resource.description}
        </p>

        {/* Tags */}
        {resource.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {resource.tags.slice(0, 4).map(tag => (
              <span key={tag} className="text-xs bg-surface text-text-muted px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Age ranges */}
        <div className="flex flex-wrap gap-1.5">
          {resource.ageRanges.slice(0, 3).map(age => (
            <AgeTag key={age} age={age} />
          ))}
          {resource.ageRanges.length > 3 && (
            <span className="text-xs bg-surface text-text-muted px-2.5 py-1 rounded-full font-medium">
              +{resource.ageRanges.length - 3} more
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-1 border-t border-border-subtle">
          {resource.website && (
            <a
              href={resource.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-forest hover:underline"
            >
              Visit Website →
            </a>
          )}
          {resource.phone && (
            <a
              href={`tel:${resource.phone}`}
              className="text-sm font-semibold text-text-muted hover:text-ink transition-colors"
            >
              {resource.phone}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
