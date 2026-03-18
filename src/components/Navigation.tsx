'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navLinks = [
  { href: '/events', label: 'Events' },
  { href: '/resources', label: 'Resources' },
  { href: '/blog', label: 'Blog' },
]

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-display font-bold text-xl text-ink hover:opacity-80 transition-opacity flex items-center gap-1.5"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-forest inline-block" />
          <span>Lakeview</span>
          <span className="text-forest">Littles</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                pathname === link.href
                  ? 'bg-surface text-ink'
                  : 'text-text-muted hover:text-ink hover:bg-surface'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/resources"
            className="ml-3 bg-forest text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-green-900 transition-colors"
          >
            Find Resources
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-surface transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-ink transition-transform duration-200 ${mobileOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block w-5 h-0.5 bg-ink transition-opacity duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-ink transition-transform duration-200 ${mobileOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border-subtle px-5 py-4 flex flex-col gap-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                pathname === link.href
                  ? 'bg-surface text-ink'
                  : 'text-text-muted hover:bg-surface hover:text-ink'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/resources"
            onClick={() => setMobileOpen(false)}
            className="mt-2 bg-forest text-white text-base font-semibold px-4 py-3 rounded-xl text-center hover:bg-green-900 transition-colors"
          >
            Find Resources
          </Link>
        </div>
      )}
    </nav>
  )
}
