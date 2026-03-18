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
        {/* Logo — Concept C: Star Over the Skyline */}
        <Link
          href="/"
          className="hover:opacity-80 transition-opacity flex items-center gap-2.5"
          onClick={() => setMobileOpen(false)}
        >
          <svg width="38" height="38" viewBox="0 0 100 100" fill="none">
            <polygon points="82,4 84.75,10.24 91.53,9.5 87.5,15 91.53,20.5 84.75,19.76 82,26 79.25,19.76 72.47,20.5 76.5,15 72.47,9.5 79.25,10.24" fill="#E8634A" />
            <rect x="2" y="69" width="5" height="9" rx="1" fill="#7B3F6E" />
            <rect x="8" y="65" width="3" height="13" rx="1" fill="#7B3F6E" />
            <rect x="13" y="48" width="14" height="30" rx="1" fill="#7B3F6E" />
            <rect x="14" y="40" width="12" height="8" rx="1" fill="#7B3F6E" />
            <rect x="16" y="32" width="8" height="8" rx="1" fill="#7B3F6E" />
            <rect x="16" y="19" width="3" height="13" rx="1" fill="#7B3F6E" />
            <rect x="21" y="19" width="3" height="13" rx="1" fill="#7B3F6E" />
            <rect x="29" y="62" width="4" height="16" rx="1" fill="#7B3F6E" />
            <rect x="34" y="57" width="3" height="21" rx="1" fill="#7B3F6E" />
            <polygon points="39,78 53,78 50,40 42,40" fill="#7B3F6E" />
            <line x1="39" y1="78" x2="50" y2="40" stroke="white" strokeWidth="1.3" />
            <line x1="53" y1="78" x2="42" y2="40" stroke="white" strokeWidth="1.3" />
            <rect x="43" y="33" width="2" height="7" rx="0.5" fill="#7B3F6E" />
            <rect x="48" y="33" width="2" height="7" rx="0.5" fill="#7B3F6E" />
            <rect x="55" y="67" width="4" height="11" rx="1" fill="#7B3F6E" />
            <rect x="60" y="63" width="3" height="15" rx="1" fill="#7B3F6E" />
            <rect x="64" y="69" width="3" height="9" rx="1" fill="#7B3F6E" />
            <circle cx="83" cy="60" r="10" fill="#7B3F6E" />
            <line x1="73" y1="60" x2="93" y2="60" stroke="white" strokeWidth="0.9" />
            <line x1="83" y1="50" x2="83" y2="70" stroke="white" strokeWidth="0.9" />
            <line x1="75.93" y1="52.93" x2="90.07" y2="67.07" stroke="white" strokeWidth="0.9" />
            <line x1="90.07" y1="52.93" x2="75.93" y2="67.07" stroke="white" strokeWidth="0.9" />
            <circle cx="83" cy="60" r="2" fill="white" />
            <path d="M 0 78 C 15 73 30 83 50 78 C 70 73 85 83 100 78 L 100 95 L 0 95 Z" fill="#7BA8C4" opacity="0.85" />
          </svg>
          <div style={{ fontFamily: 'var(--font-nunito)', lineHeight: 1.1 }}>
            <div style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#A87098' }}>LAKEVIEW</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#7B3F6E' }}>LITTLES</div>
          </div>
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
            className="ml-3 bg-forest text-white text-sm font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-colors"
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
            className="mt-2 bg-forest text-white text-base font-semibold px-4 py-3 rounded-xl text-center hover:opacity-90 transition-colors"
          >
            Find Resources
          </Link>
        </div>
      )}
    </nav>
  )
}
