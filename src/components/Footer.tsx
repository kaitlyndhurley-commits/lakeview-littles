'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none">
                <polygon points="82,4 84.75,10.24 91.53,9.5 87.5,15 91.53,20.5 84.75,19.76 82,26 79.25,19.76 72.47,20.5 76.5,15 72.47,9.5 79.25,10.24" fill="#E8634A" />
                <rect x="2" y="69" width="5" height="9" rx="1" fill="white" opacity="0.85" />
                <rect x="8" y="65" width="3" height="13" rx="1" fill="white" opacity="0.85" />
                <rect x="13" y="48" width="14" height="30" rx="1" fill="white" opacity="0.85" />
                <rect x="14" y="40" width="12" height="8" rx="1" fill="white" opacity="0.85" />
                <rect x="16" y="32" width="8" height="8" rx="1" fill="white" opacity="0.85" />
                <rect x="16" y="19" width="3" height="13" rx="1" fill="white" opacity="0.85" />
                <rect x="21" y="19" width="3" height="13" rx="1" fill="white" opacity="0.85" />
                <rect x="29" y="62" width="4" height="16" rx="1" fill="white" opacity="0.85" />
                <rect x="34" y="57" width="3" height="21" rx="1" fill="white" opacity="0.85" />
                <polygon points="39,78 53,78 50,40 42,40" fill="white" opacity="0.85" />
                <line x1="39" y1="78" x2="50" y2="40" stroke="#2A1F2E" strokeWidth="1.3" />
                <line x1="53" y1="78" x2="42" y2="40" stroke="#2A1F2E" strokeWidth="1.3" />
                <rect x="43" y="33" width="2" height="7" rx="0.5" fill="white" opacity="0.85" />
                <rect x="48" y="33" width="2" height="7" rx="0.5" fill="white" opacity="0.85" />
                <rect x="55" y="67" width="4" height="11" rx="1" fill="white" opacity="0.85" />
                <rect x="60" y="63" width="3" height="15" rx="1" fill="white" opacity="0.85" />
                <rect x="64" y="69" width="3" height="9" rx="1" fill="white" opacity="0.85" />
                <circle cx="83" cy="60" r="10" fill="white" opacity="0.85" />
                <line x1="73" y1="60" x2="93" y2="60" stroke="#2A1F2E" strokeWidth="0.9" />
                <line x1="83" y1="50" x2="83" y2="70" stroke="#2A1F2E" strokeWidth="0.9" />
                <line x1="75.93" y1="52.93" x2="90.07" y2="67.07" stroke="#2A1F2E" strokeWidth="0.9" />
                <line x1="90.07" y1="52.93" x2="75.93" y2="67.07" stroke="#2A1F2E" strokeWidth="0.9" />
                <circle cx="83" cy="60" r="2" fill="#2A1F2E" />
                <path d="M 0 78 C 15 73 30 83 50 78 C 70 73 85 83 100 78 L 100 95 L 0 95 Z" fill="#7BA8C4" opacity="0.6" />
              </svg>
              <div style={{ fontFamily: 'var(--font-nunito)', lineHeight: 1.1 }}>
                <div style={{ fontSize: '0.55rem', fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>LAKEVIEW</div>
                <div style={{ fontSize: '0.9rem', fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'white' }}>LITTLES</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Chicago&apos;s Lakeview neighborhood guide for moms raising little ones.
              Events, resources, and honest recommendations — all in one place.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display font-semibold text-sm text-gray-400 uppercase tracking-widest mb-4">Explore</h3>
            <div className="flex flex-col gap-3">
              {[
                { href: '/events', label: 'Events Calendar' },
                { href: '/resources', label: 'Resources Directory' },
                { href: '/blog', label: 'Blog' },
              ].map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-semibold text-sm text-gray-400 uppercase tracking-widest mb-4">Stay in the Loop</h3>
            <p className="text-gray-400 text-sm mb-4">
              New events and resources delivered to your inbox. No spam, just the good stuff.
            </p>
            <form className="flex gap-2" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white/10 text-white placeholder-gray-500 text-sm px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-forest transition-colors"
              />
              <button
                type="submit"
                className="bg-forest text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Lakeview Littles · Made with ♥ in Chicago
          </p>
          <p className="text-gray-600 text-xs">
            Lakeview, Chicago · North Side
          </p>
        </div>
      </div>
    </footer>
  )
}
