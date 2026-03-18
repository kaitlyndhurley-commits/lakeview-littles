import type { Event } from '@/data/types'
import AgeTag from './AgeTag'

const CATEGORY_COLORS: Record<string, string> = {
  fitness:   'bg-coral/10 text-orange-700',
  arts:      'bg-plum/10 text-pink-700',
  music:     'bg-teal/10 text-blue-700',
  storytime: 'bg-sunny/20 text-amber-700',
  outdoor:   'bg-mint/10 text-sky-600',
  community: 'bg-blue-50 text-blue-700',
  classes:   'bg-orange-50 text-orange-700',
  sports:    'bg-emerald-50 text-emerald-700',
}

interface EventCardProps {
  event: Event
}

export default function EventCard({ event }: EventCardProps) {
  const categoryStyle = CATEGORY_COLORS[event.category] ?? 'bg-gray-100 text-gray-600'

  return (
    <div className="bg-white rounded-3xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 p-6 flex flex-col gap-4 border border-border-subtle">
      {/* Date + category */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display font-bold text-forest text-sm">{event.date}</p>
          <p className="text-text-muted text-sm">{event.time}</p>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${categoryStyle}`}>
          {event.category}
        </span>
      </div>

      {/* Title + venue */}
      <div>
        <h3 className="font-display font-bold text-ink text-lg leading-snug mb-1">
          {event.title}
        </h3>
        <p className="text-text-muted text-sm font-medium">{event.venue}</p>
      </div>

      {/* Description */}
      <p className="text-ink/70 text-sm leading-relaxed line-clamp-3 flex-1">
        {event.description}
      </p>

      {/* Footer */}
      <div className="flex items-end justify-between gap-3 pt-1">
        <div className="flex flex-wrap gap-1.5">
          {event.ageRanges.map(age => (
            <AgeTag key={age} age={age} />
          ))}
        </div>
        <span className="font-display font-bold text-ink text-sm whitespace-nowrap">
          {event.price}
        </span>
      </div>

      {event.recurring && (
        <p className="text-xs text-text-muted border-t border-border-subtle pt-3">
          🔁 {event.recurring}
        </p>
      )}
    </div>
  )
}
