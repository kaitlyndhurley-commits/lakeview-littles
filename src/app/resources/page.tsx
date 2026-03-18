'use client'

import { useState, useMemo } from 'react'
import { resources } from '@/data/resources'
import type { ResourceCategory } from '@/data/types'
import ResourceCard from '@/components/ResourceCard'

const CATEGORIES: { value: ResourceCategory | 'all'; label: string; emoji: string }[] = [
  { value: 'all',                  label: 'All Resources',         emoji: '✨' },
  { value: 'classes-activities',   label: 'Classes & Activities',  emoji: '🎨' },
  { value: 'birthday-venues',      label: 'Birthday Venues',       emoji: '🎂' },
  { value: 'pediatricians-health', label: 'Pediatricians',         emoji: '🩺' },
  { value: 'playgrounds-parks',    label: 'Parks & Playgrounds',   emoji: '🌳' },
  { value: 'baby-gear',            label: 'Baby Gear & Shopping',  emoji: '🛒' },
]

const CATEGORY_ACCENT: Record<string, string> = {
  'classes-activities':   'bg-coral',
  'birthday-venues':      'bg-plum',
  'pediatricians-health': 'bg-teal',
  'playgrounds-parks':    'bg-mint',
  'baby-gear':            'bg-sunny',
}

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState<ResourceCategory | 'all'>('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    let list = activeCategory === 'all'
      ? resources
      : resources.filter(r => r.category === activeCategory)

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some(t => t.toLowerCase().includes(q)) ||
        r.neighborhood.toLowerCase().includes(q)
      )
    }
    return list
  }, [activeCategory, search])

  // Group resources by category for "all" view
  const grouped = useMemo(() => {
    if (activeCategory !== 'all' || search.trim()) return null
    const groups: Partial<Record<ResourceCategory, typeof resources>> = {}
    resources.forEach(r => {
      if (!groups[r.category]) groups[r.category] = []
      groups[r.category]!.push(r)
    })
    return groups
  }, [activeCategory, search])

  return (
    <>
      {/* Header */}
      <section className="bg-white border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14">
          <p className="text-forest font-semibold text-sm uppercase tracking-widest mb-2">Lakeview Littles</p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-ink mb-3">
            Resources Directory
          </h1>
          <p className="text-text-muted text-lg max-w-xl mb-8">
            The best Lakeview-area classes, parks, doctors, birthday venues, and more — curated and organized.
          </p>
          {/* Search */}
          <div className="relative max-w-md">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-lg">🔍</span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search resources..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl border border-border-subtle bg-surface text-sm text-ink placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Category filter */}
      <section className="sticky top-16 z-40 bg-white/95 backdrop-blur-sm border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-4">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map(cat => (
              <button
                key={cat.value}
                onClick={() => { setActiveCategory(cat.value); setSearch('') }}
                className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                  activeCategory === cat.value
                    ? 'bg-ink text-white'
                    : 'bg-surface text-text-muted hover:bg-gray-100 hover:text-ink'
                }`}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">🤔</span>
            <h3 className="font-display font-bold text-xl text-ink mb-2">Nothing found</h3>
            <p className="text-text-muted">Try adjusting your search or category filter.</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('all') }}
              className="mt-4 text-forest font-semibold text-sm hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : grouped && !search ? (
          // Grouped view
          <div className="flex flex-col gap-14">
            {Object.entries(grouped).map(([category, items]) => {
              const catConfig = CATEGORIES.find(c => c.value === category)
              const accent = CATEGORY_ACCENT[category] ?? 'bg-gray-400'
              return (
                <div key={category}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-1 h-8 rounded-full ${accent}`} />
                    <h2 className="font-display font-bold text-2xl text-ink">
                      {catConfig?.emoji} {catConfig?.label ?? category}
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items!.map(resource => (
                      <ResourceCard key={resource.id} resource={resource} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          // Flat filtered view
          <>
            <p className="text-text-muted text-sm mb-6">
              Showing <span className="font-semibold text-ink">{filtered.length}</span> resource{filtered.length !== 1 ? 's' : ''}
              {search && <> matching &ldquo;<span className="font-semibold text-ink">{search}</span>&rdquo;</>}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(resource => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Submit CTA */}
      <section className="bg-surface py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 text-center">
          <h3 className="font-display font-bold text-2xl text-ink mb-3">
            Know a resource we&apos;re missing?
          </h3>
          <p className="text-text-muted mb-6">
            Recommend a business, park, class, or service you love.
          </p>
          <a
            href="mailto:hello@lakeviewlittles.com?subject=Resource Suggestion"
            className="bg-teal text-white font-semibold px-6 py-3 rounded-2xl hover:opacity-90 transition-opacity inline-block"
          >
            Suggest a Resource →
          </a>
        </div>
      </section>
    </>
  )
}
