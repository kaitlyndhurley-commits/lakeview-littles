'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-ink text-white mt-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-forest inline-block" />
              <span className="font-display font-bold text-xl">Lakeview<span className="text-forest">Littles</span></span>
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
                className="bg-forest text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-green-900 transition-colors whitespace-nowrap"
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
