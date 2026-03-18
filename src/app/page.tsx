'use client'

import Link from 'next/link'
import { Bebas_Neue, DM_Serif_Display } from 'next/font/google'
import { events } from '@/data/events'
import { posts } from '@/data/posts'
import { resources } from '@/data/resources'
import AgeTag from '@/components/AgeTag'

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
})

const dmSerif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-serif',
  style: ['normal', 'italic'],
})

// CTA L-train line colors — actual CTA line colors, used as decorative accent bars
const L_LINES = [
  { color: '#C60C30', label: 'Red' },
  { color: '#00A1DE', label: 'Blue' },
  { color: '#009B3A', label: 'Green' },
  { color: '#62361B', label: 'Brown' },
  { color: '#F9461C', label: 'Orange' },
  { color: '#E27EA6', label: 'Pink' },
  { color: '#522398', label: 'Purple' },
  { color: '#F9E300', label: 'Yellow' },
]

// Updated to new vivid palette
const TICKET_COLOR: Record<string, string> = {
  fitness:   '#EF4444',
  arts:      '#9333EA',
  music:     '#2DD4BF',
  storytime: '#FBBF24',
  outdoor:   '#10B981',
  community: '#7B3F6E',
  classes:   '#EF4444',
  sports:    '#2DD4BF',
}

// Iconic Chicago skyline SVG — Willis Tower, John Hancock, Navy Pier Ferris Wheel
function HeroSkyline() {
  const fill = '#7B3F6E'
  const lake = '#7BA8C4'
  return (
    <svg
      viewBox="0 0 700 380"
      fill="none"
      preserveAspectRatio="xMaxYMax meet"
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    >
      {/* ── Far-left small buildings ── */}
      <rect x="8"  y="240" width="15" height="28" rx="1" fill={fill} />
      <rect x="26" y="218" width="12" height="50" rx="1" fill={fill} />
      <rect x="41" y="228" width="16" height="40" rx="1" fill={fill} />
      <rect x="60" y="210" width="10" height="58" rx="1" fill={fill} />

      {/* ── Willis Tower — stepped setbacks + twin spires ── */}
      <rect x="76"  y="148" width="64" height="120" rx="1" fill={fill} />
      <rect x="81"  y="112" width="54" height="36"  rx="1" fill={fill} />
      <rect x="89"  y="76"  width="38" height="36"  rx="1" fill={fill} />
      <rect x="90"  y="20"  width="13" height="56"  rx="1" fill={fill} />
      <rect x="113" y="20"  width="13" height="56"  rx="1" fill={fill} />

      {/* ── Mid filler buildings ── */}
      <rect x="146" y="195" width="18" height="73" rx="1" fill={fill} />
      <rect x="167" y="178" width="14" height="90" rx="1" fill={fill} />
      <rect x="184" y="205" width="20" height="63" rx="1" fill={fill} />
      <rect x="207" y="185" width="16" height="83" rx="1" fill={fill} />

      {/* ── John Hancock — tapered trapezoid + X-brace ── */}
      <polygon points="228,268 312,268 294,90 246,90" fill={fill} />
      <line x1="228" y1="268" x2="294" y2="90"  stroke="white" strokeWidth="3.5" opacity="0.4" />
      <line x1="312" y1="268" x2="246" y2="90"  stroke="white" strokeWidth="3.5" opacity="0.4" />
      <rect x="247" y="38"  width="10" height="52" rx="1" fill={fill} />
      <rect x="283" y="38"  width="10" height="52" rx="1" fill={fill} />

      {/* ── Small buildings right of Hancock ── */}
      <rect x="320" y="205" width="18" height="63" rx="1" fill={fill} />
      <rect x="341" y="190" width="14" height="78" rx="1" fill={fill} />
      <rect x="358" y="215" width="20" height="53" rx="1" fill={fill} />
      <rect x="382" y="198" width="16" height="70" rx="1" fill={fill} />

      {/* ── Navy Pier Ferris Wheel ── */}
      <circle cx="480" cy="205" r="45" fill={fill} />
      <line x1="435" y1="205" x2="525" y2="205" stroke="white" strokeWidth="2" opacity="0.35" />
      <line x1="480" y1="160" x2="480" y2="250" stroke="white" strokeWidth="2" opacity="0.35" />
      <line x1="448" y1="173" x2="512" y2="237" stroke="white" strokeWidth="2" opacity="0.35" />
      <line x1="512" y1="173" x2="448" y2="237" stroke="white" strokeWidth="2" opacity="0.35" />
      <circle cx="480" cy="205" r="7" fill="white" opacity="0.4" />
      <line x1="465" y1="250" x2="456" y2="264" stroke={fill} strokeWidth="5" />
      <line x1="495" y1="250" x2="504" y2="264" stroke={fill} strokeWidth="5" />
      <rect x="442" y="260" width="76" height="8" rx="2" fill={fill} />

      {/* ── Right filler buildings ── */}
      <rect x="544" y="225" width="20" height="43" rx="1" fill={fill} />
      <rect x="567" y="210" width="15" height="58" rx="1" fill={fill} />
      <rect x="585" y="220" width="18" height="48" rx="1" fill={fill} />
      <rect x="606" y="230" width="25" height="38" rx="1" fill={fill} />
      <rect x="634" y="215" width="20" height="53" rx="1" fill={fill} />
      <rect x="657" y="235" width="22" height="33" rx="1" fill={fill} />
      <rect x="682" y="220" width="18" height="48" rx="1" fill={fill} />

    </svg>
  )
}

// Updated to new vivid palette
const RESOURCE_CATS = [
  { key: 'classes-activities',   label: 'CLASSES & ACTIVITIES',   color: '#EF4444' },
  { key: 'birthday-venues',      label: 'BIRTHDAY VENUES',        color: '#9333EA' },
  { key: 'pediatricians-health', label: 'PEDIATRICIANS & HEALTH', color: '#2DD4BF' },
  { key: 'playgrounds-parks',    label: 'PARKS & PLAYGROUNDS',    color: '#FBBF24' },
]

export default function HomePage() {
  const displayEvents = events.slice(0, 7)
  const featuredPost  = posts.find(p => p.featured)
  const sidePosts     = posts.filter(p => !p.featured).slice(0, 2)

  return (
    <div className={`${bebas.variable} ${dmSerif.variable}`}>

      {/* ─────────────── HERO ─────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'white', paddingTop: 48, paddingBottom: 20, borderBottom: '4px solid #7BA8C4' }}
      >
        {/* Subtle Chicago street-grid on white */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.028) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.028) 1px, transparent 1px)
            `,
            backgroundSize: '44px 44px',
          }}
        />

        {/* Berry accent bar — top right */}
        <div className="absolute top-0 right-0 z-10" style={{ height: 5, width: 120, background: '#7B3F6E' }} />

        {/* Eyebrow — forest green on white */}
        <div className="relative z-10 px-6 sm:px-12" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <p
            className="mb-6"
            style={{ fontFamily: 'var(--font-nunito)', fontSize: 12, fontWeight: 800, color: '#7B3F6E', letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.7 }}
          >
            ✶ LAKEVIEW, CHICAGO
          </p>

          {/* Wordmark — the logo popping on white */}
          <h1 style={{ fontFamily: 'var(--font-bebas)', lineHeight: 0.88, letterSpacing: '-0.01em', margin: '0 0 32px' }}>
            <span className="block" style={{ fontSize: 'clamp(64px, 11vw, 148px)', color: '#7B3F6E' }}>LAKE</span>
            <span className="block" style={{ fontSize: 'clamp(64px, 11vw, 148px)', color: '#7B3F6E', marginLeft: '4%' }}>VIEW</span>
            <span style={{ fontSize: 'clamp(32px, 5.5vw, 74px)', color: '#EF4444', display: 'block', marginLeft: '8%', marginTop: 6 }}>
              LITTLES ✶
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p
              style={{ fontFamily: 'var(--font-nunito)', fontSize: 'clamp(15px, 1.6vw, 19px)', fontWeight: 600, color: '#555', maxWidth: 380, lineHeight: 1.65, margin: 0 }}
            >
              Chicago&apos;s North Side neighborhood guide for moms raising little ones in and around Lakeview.
            </p>
            <div className="flex flex-wrap gap-3" style={{ marginTop: 50 }}>
              <Link
                href="/events"
                style={{ fontFamily: 'var(--font-bebas)', fontSize: 18, letterSpacing: '0.06em', background: '#7B3F6E', color: 'white', padding: '12px 28px', borderRadius: 999, textDecoration: 'none' }}
              >
                BROWSE EVENTS
              </Link>
              <Link
                href="/resources"
                style={{ fontFamily: 'var(--font-bebas)', fontSize: 18, letterSpacing: '0.06em', background: 'transparent', color: '#7B3F6E', padding: '10px 26px', borderRadius: 999, border: '2px solid #7B3F6E', textDecoration: 'none' }}
              >
                FIND RESOURCES
              </Link>
            </div>
          </div>
        </div>

        {/* Skyline silhouette — landmark silhouettes, very subtle */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{ opacity: 0.13 }}
          aria-hidden="true"
        >
          <HeroSkyline />
        </div>

        {/* Lake Michigan — sits at building baseline, own opacity */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 700 380" fill="none" preserveAspectRatio="xMaxYMax meet" style={{ width: '100%', height: '100%' }}>
            <path
              d="M 0 268 C 80 258 160 278 260 268 C 360 258 440 278 560 268 C 640 260 680 272 700 268 L 700 380 L 0 380 Z"
              fill="#7BA8C4"
              opacity="0.28"
            />
          </svg>
        </div>

      </section>

      {/* ─────────────── 01 EVENTS ─────────────── */}
      <section className="bg-white py-20 overflow-hidden">
        <div className="px-6 sm:px-12" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="flex items-end justify-between mb-10">
            <div>
              <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 13, color: '#7B3F6E', letterSpacing: '0.22em', marginBottom: 4 }}>
                01 — WHAT&apos;S ON
              </p>
              <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(44px, 7vw, 88px)', color: '#1C1C22', lineHeight: 0.9, margin: 0 }}>
                UPCOMING<br />EVENTS
              </h2>
            </div>
            <Link
              href="/events"
              style={{ fontFamily: 'var(--font-bebas)', fontSize: 17, color: '#7B3F6E', textDecoration: 'none', letterSpacing: '0.05em', borderBottom: '2px solid #7B3F6E', paddingBottom: 2 }}
            >
              ALL EVENTS →
            </Link>
          </div>
        </div>

        {/* Horizontal-scroll ticket row */}
        <div
          className="flex gap-3 overflow-x-auto pb-4"
          style={{ paddingLeft: 24, paddingRight: 24, maxWidth: 1248, margin: '0 auto' }}
        >
          {displayEvents.map(event => {
            const accent = TICKET_COLOR[event.category] ?? '#7B3F6E'
            return (
              <article
                key={event.id}
                className="flex-shrink-0 rounded-2xl overflow-hidden border border-[#EAEAEE] bg-white flex flex-col"
                style={{ width: 252, transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(-5px)'
                  el.style.boxShadow = '0 14px 40px rgba(0,0,0,0.13)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = ''
                  el.style.boxShadow = ''
                }}
              >
                <div style={{ background: accent, padding: '14px 16px' }}>
                  <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 12, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.18em', margin: '0 0 2px' }}>
                    {event.category.toUpperCase()}
                  </p>
                  <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 26, color: 'white', lineHeight: 1, margin: '0 0 2px' }}>
                    {event.date.split(',')[0].toUpperCase()}
                  </p>
                  <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 15, color: 'rgba(255,255,255,0.7)', margin: 0 }}>
                    {event.time}
                  </p>
                </div>

                <div className="flex flex-col gap-2 flex-1" style={{ padding: '14px 16px' }}>
                  <h3 style={{ fontFamily: 'var(--font-bebas)', fontSize: 20, color: '#1C1C22', lineHeight: 1.1, margin: 0 }}>
                    {event.title}
                  </h3>
                  <p style={{ fontSize: 11, color: '#71717A', fontWeight: 600, margin: 0 }}>{event.venue}</p>
                  <p style={{ fontSize: 12, color: '#4a4a52', lineHeight: 1.55, margin: 0, flex: 1 }}>
                    {event.description.slice(0, 75)}…
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {event.ageRanges.slice(0, 2).map(a => <AgeTag key={a} age={a} size="sm" />)}
                  </div>
                </div>

                <div
                  className="flex items-center justify-between"
                  style={{ borderTop: '1.5px dashed #EAEAEE', padding: '10px 16px' }}
                >
                  <span style={{ fontFamily: 'var(--font-bebas)', fontSize: 18, color: accent }}>{event.price}</span>
                  {event.recurring && (
                    <span style={{ fontSize: 10, color: '#71717A' }}>🔁 {event.recurring.replace('Every ', '')}</span>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* ─────────────── 02 RESOURCES ─────────────── */}
      <section className="py-20" style={{ background: '#7B3F6E' }}>
        <div className="px-6 sm:px-12" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="mb-12">
            <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 13, color: '#EF4444', letterSpacing: '0.22em', marginBottom: 4 }}>
              02 — THE NEIGHBORHOOD
            </p>
            <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(44px, 7vw, 88px)', color: 'white', lineHeight: 0.9, margin: 0 }}>
              RESOURCES<br />
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>DIRECTORY</span>
            </h2>
          </div>

          <div className="flex flex-col gap-10">
            {RESOURCE_CATS.map(cat => {
              const items = resources.filter(r => r.category === cat.key).slice(0, 3)
              if (!items.length) return null
              return (
                <div key={cat.key}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="rounded-full flex-shrink-0" style={{ width: 8, height: 8, background: cat.color }} />
                    <span style={{ fontFamily: 'var(--font-bebas)', fontSize: 13, color: cat.color, letterSpacing: '0.2em' }}>
                      {cat.label}
                    </span>
                    <div className="flex-1" style={{ height: 1, background: 'rgba(255,255,255,0.1)' }} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {items.map(r => (
                      <div
                        key={r.id}
                        className="rounded-xl flex flex-col gap-2"
                        style={{ background: 'rgba(255,255,255,0.07)', borderLeft: `3px solid ${cat.color}`, padding: '16px 18px', transition: 'background 0.2s' }}
                        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.13)'}
                        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'}
                      >
                        <h3 style={{ fontFamily: 'var(--font-bebas)', fontSize: 20, color: 'white', margin: 0, lineHeight: 1.1 }}>{r.name}</h3>
                        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', margin: 0, fontWeight: 600 }}>{r.neighborhood}</p>
                        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', margin: 0, lineHeight: 1.55 }}>{r.description.slice(0, 95)}…</p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          <Link
            href="/resources"
            className="inline-block mt-10"
            style={{ fontFamily: 'var(--font-bebas)', fontSize: 17, color: 'white', textDecoration: 'none', letterSpacing: '0.05em', borderBottom: '2px solid rgba(255,255,255,0.35)', paddingBottom: 2 }}
          >
            VIEW ALL RESOURCES →
          </Link>
        </div>
      </section>

      {/* ─────────────── 03 BLOG ─────────────── */}
      <section className="py-20" style={{ background: '#FDFAF4' }}>
        <div className="px-6 sm:px-12" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="flex items-end justify-between mb-12">
            <div>
              <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 13, color: '#7B3F6E', letterSpacing: '0.22em', marginBottom: 4 }}>
                03 — READ
              </p>
              <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(44px, 7vw, 88px)', color: '#1C1C22', lineHeight: 0.9, margin: 0 }}>
                NEIGHBORHOOD<br />GUIDES
              </h2>
            </div>
            <Link
              href="/blog"
              style={{ fontFamily: 'var(--font-bebas)', fontSize: 17, color: '#7B3F6E', textDecoration: 'none', letterSpacing: '0.05em', borderBottom: '2px solid #7B3F6E', paddingBottom: 2 }}
            >
              ALL POSTS →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
            {featuredPost && (
              <Link href={`/blog/${featuredPost.slug}`} className="lg:col-span-2 block" style={{ textDecoration: 'none' }}>
                <article
                  className="rounded-2xl overflow-hidden"
                  style={{ background: 'white', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', transition: 'transform 0.25s ease, box-shadow 0.25s ease' }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateY(-5px)'
                    el.style.boxShadow = '0 16px 40px rgba(0,0,0,0.12)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = ''
                    el.style.boxShadow = ''
                  }}
                >
                  <div className="relative overflow-hidden flex items-end" style={{ height: 220, background: featuredPost.coverColor, padding: '20px 28px' }}>
                    <span
                      className="absolute pointer-events-none select-none"
                      style={{ top: -8, right: -4, fontFamily: 'var(--font-bebas)', fontSize: 140, color: 'rgba(0,0,0,0.1)', lineHeight: 1 }}
                      aria-hidden="true"
                    >
                      {featuredPost.category.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="relative z-10 rounded" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontFamily: 'var(--font-bebas)', fontSize: 13, letterSpacing: '0.18em', padding: '4px 10px', backdropFilter: 'blur(4px)' }}>
                      {featuredPost.category.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ padding: '24px 28px' }}>
                    <h3 style={{ fontFamily: 'var(--font-dm-serif)', fontSize: 26, color: '#1C1C22', lineHeight: 1.25, margin: '0 0 12px' }}>
                      {featuredPost.title}
                    </h3>
                    <p style={{ fontSize: 14, color: '#71717A', lineHeight: 1.7, margin: '0 0 16px' }}>{featuredPost.excerpt}</p>
                    <p style={{ fontSize: 12, color: '#9494A0' }}>{featuredPost.author} · {featuredPost.date} · {featuredPost.readTime}</p>
                  </div>
                </article>
              </Link>
            )}

            <div className="flex flex-col gap-4">
              {sidePosts.map(post => (
                <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                  <article
                    className="flex overflow-hidden rounded-xl"
                    style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.05)', transition: 'transform 0.2s ease' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = ''}
                  >
                    <div className="flex-shrink-0" style={{ width: 6, background: post.coverColor }} />
                    <div style={{ padding: '16px 18px' }}>
                      <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 11, color: '#9494A0', letterSpacing: '0.18em', margin: '0 0 6px' }}>
                        {post.category.toUpperCase()} · {post.readTime}
                      </p>
                      <h3 style={{ fontFamily: 'var(--font-dm-serif)', fontSize: 18, color: '#1C1C22', lineHeight: 1.3, margin: 0 }}>
                        {post.title}
                      </h3>
                    </div>
                  </article>
                </Link>
              ))}

              {posts[2] && (
                <Link
                  href={`/blog/${posts[2].slug}`}
                  className="block rounded-xl overflow-hidden"
                  style={{ background: posts[2].coverColor, padding: '20px', textDecoration: 'none', transition: 'opacity 0.2s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = '0.85'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = '1'}
                >
                  <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 11, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.18em', margin: '0 0 6px' }}>
                    {posts[2].category.toUpperCase()}
                  </p>
                  <h3 style={{ fontFamily: 'var(--font-dm-serif)', fontSize: 18, color: 'white', lineHeight: 1.3, margin: 0 }}>
                    {posts[2].title}
                  </h3>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── ABOUT ─────────────── */}
      <section className="relative overflow-hidden py-20" style={{ background: '#EF4444' }}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />
        <span
          className="absolute pointer-events-none select-none"
          style={{ right: -20, top: '50%', transform: 'translateY(-50%)', fontFamily: 'var(--font-bebas)', fontSize: 320, color: 'rgba(255,255,255,0.07)', lineHeight: 1 }}
          aria-hidden="true"
        >✶</span>

        <div className="relative z-10 px-6 sm:px-12" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ maxWidth: 600 }}>
            <p style={{ fontFamily: 'var(--font-bebas)', fontSize: 13, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.22em', marginBottom: 16 }}>
              ABOUT THIS SITE
            </p>
            <h2 style={{ fontFamily: 'var(--font-bebas)', fontSize: 'clamp(40px, 6vw, 72px)', color: 'white', lineHeight: 0.95, margin: '0 0 20px' }}>
              I&apos;M KAITLYN.<br />NEW MOM.<br />LAKEVIEW RESIDENT.
            </h2>
            <p style={{ fontFamily: 'var(--font-dm-serif)', fontStyle: 'italic', fontSize: 20, color: 'rgba(255,255,255,0.8)', lineHeight: 1.65, margin: '0 0 32px' }}>
              I spent too many late nights digging through Facebook groups for basic information.
              This is the site I wished existed.
            </p>
            <Link
              href="/blog/new-mom-guide-lakeview"
              style={{ display: 'inline-block', fontFamily: 'var(--font-bebas)', fontSize: 18, letterSpacing: '0.06em', background: 'white', color: '#EF4444', padding: '13px 28px', borderRadius: 999, textDecoration: 'none' }}
            >
              READ THE NEW MOM&apos;S GUIDE →
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
