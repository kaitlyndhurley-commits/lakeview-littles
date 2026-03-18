'use client'

import { useState } from 'react'
import { events } from '@/data/events'
import type { AgeRange } from '@/data/types'
import EventCard from '@/components/EventCard'
import { AGE_CONFIG } from '@/components/AgeTag'

const AGE_FILTERS: { value: AgeRange | 'all'; label: string }[] = [
  { value: 'all',        label: 'All Ages' },
  { value: 'infant',     label: 'Infant 0–6m' },
  { value: 'baby',       label: 'Baby 6–12m' },
  { value: 'toddler',    label: 'Toddler 1–3' },
  { value: 'preschool',  label: 'Preschool 3–5' },
  { value: 'school-age', label: 'School Age 5+' },
]

const FILTER_STYLES: Record<string, { active: string; inactive: string }> = {
  all:          { active: 'bg-ink text-white',        inactive: 'bg-surface text-text-muted hover:bg-gray-100' },
  infant:       { active: 'bg-plum text-white',   inactive: 'bg-plum/10 text-pink-700 hover:bg-plum/20' },
  baby:         { active: 'bg-teal text-white',   inactive: 'bg-teal/10 text-blue-700 hover:bg-teal/20' },
  toddler:      { active: 'bg-coral text-white',  inactive: 'bg-coral/10 text-orange-700 hover:bg-coral/20' },
  preschool:    { active: 'bg-sunny text-ink',    inactive: 'bg-sunny/20 text-amber-700 hover:bg-sunny/30' },
  'school-age': { active: 'bg-mint text-white',   inactive: 'bg-mint/10 text-sky-600 hover:bg-mint/20' },
}

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState<AgeRange | 'all'>('all')

  const filtered = activeFilter === 'all'
    ? events
    : events.filter(e => e.ageRanges.includes(activeFilter))

  return (
    <>
      {/* Header */}
      <section className="bg-white border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14">
          <p className="text-forest font-semibold text-sm uppercase tracking-widest mb-2">Lakeview Littles</p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-ink mb-3">
            Events Calendar
          </h1>
          <p className="text-text-muted text-lg max-w-xl">
            Classes, story times, community events, and more. Filter by your kid&apos;s age to find what works for you.
          </p>
        </div>
      </section>

      {/* Filter chips */}
      <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-sm border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-4">
          <div className="flex gap-2 flex-wrap">
            {AGE_FILTERS.map(filter => {
              const styles = FILTER_STYLES[filter.value]
              const isActive = activeFilter === filter.value
              return (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`text-sm font-semibold px-4 py-2 rounded-full transition-all ${
                    isActive ? styles.active : styles.inactive
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Events grid */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">🔍</span>
            <h3 className="font-display font-bold text-xl text-ink mb-2">No events found</h3>
            <p className="text-text-muted">Try a different age filter, or check back soon for new events.</p>
          </div>
        ) : (
          <>
            <p className="text-text-muted text-sm mb-6">
              Showing <span className="font-semibold text-ink">{filtered.length}</span> event{filtered.length !== 1 ? 's' : ''}
              {activeFilter !== 'all' && (
                <> for <span className="font-semibold text-ink">{AGE_CONFIG[activeFilter].label}</span></>
              )}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 text-center">
          <h3 className="font-display font-bold text-2xl text-ink mb-3">Know about an event we&apos;re missing?</h3>
          <p className="text-text-muted mb-6">Help us keep this calendar complete for the whole neighborhood.</p>
          <a
            href="mailto:hello@lakeviewlittles.com?subject=Event Submission"
            className="bg-forest text-white font-semibold px-6 py-3 rounded-2xl hover:bg-green-900 transition-colors inline-block"
          >
            Submit an Event →
          </a>
        </div>
      </section>
    </>
  )
}
