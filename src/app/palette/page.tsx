'use client'

import Link from 'next/link'

/* ─── The two palette options ─────────────────────────────────────────────── */
const PALETTES = [
  {
    name: 'Option 1 — Warm Navy',
    tagline: '"I have my life together and I\'m fun at dinner parties"',
    accent: '#1B3A5C',
    colors: [
      { name: 'Anchor',      hex: '#1B3A5C', usage: 'Nav, headings, logo' },
      { name: 'Pop',         hex: '#E8634A', usage: 'CTAs, highlights, star' },
      { name: 'Honey',       hex: '#F2C46D', usage: 'Secondary accent, tags' },
      { name: 'Lake',        hex: '#7BA8C4', usage: 'Lake, cool relief' },
      { name: 'Sage',        hex: '#8BAF8A', usage: 'Parks, nature, muted tag' },
      { name: 'Base',        hex: '#FAFAF5', usage: 'Page background' },
      { name: 'Surface',     hex: '#F0EFE9', usage: 'Cards, secondary bg' },
      { name: 'Text',        hex: '#2A2520', usage: 'Body copy' },
      { name: 'Muted',       hex: '#7A7570', usage: 'Captions, meta' },
    ],
  },
  {
    name: 'Option 2 — Berry',
    tagline: '"I have a kid on my hip and a strong opinion about playgrounds"',
    accent: '#7B3F6E',
    colors: [
      { name: 'Anchor',      hex: '#7B3F6E', usage: 'Nav, headings, logo' },
      { name: 'Pop',         hex: '#E8634A', usage: 'CTAs, highlights, star' },
      { name: 'Honey',       hex: '#F2C46D', usage: 'Secondary accent, tags' },
      { name: 'Sage',        hex: '#8BAF8A', usage: 'Lake/parks, muted tag' },
      { name: 'Blush',       hex: '#F0C4BA', usage: 'Soft background accent' },
      { name: 'Base',        hex: '#FAFAF5', usage: 'Page background' },
      { name: 'Surface',     hex: '#F5F0F4', usage: 'Cards, secondary bg' },
      { name: 'Text',        hex: '#2A1F2E', usage: 'Body copy' },
      { name: 'Muted',       hex: '#7A6878', usage: 'Captions, meta' },
    ],
  },
]

/* ─── Age tag colors (same for both, just shown for context) ────────────────── */
const AGE_TAGS = [
  { label: 'Infant',     hex: '#C4A8E8', note: '0–6 mo' },
  { label: 'Baby',       hex: '#7BA8C4', note: '6–12 mo' },
  { label: 'Toddler',    hex: '#E8634A', note: '1–3 yr' },
  { label: 'Preschool',  hex: '#F2C46D', note: '3–5 yr' },
  { label: 'School age', hex: '#8BAF8A', note: '5+ yr' },
]

function Swatch({ hex, name, usage, border }: { hex: string; name: string; usage: string; border?: boolean }) {
  const isLight = ['#FAFAF5', '#F0EFE9', '#F5F0F4', '#F0C4BA'].includes(hex)
  return (
    <div style={{ borderRadius: 14, overflow: 'hidden', border: '1.5px solid #E4E4E7', boxShadow: '0 1px 6px rgba(0,0,0,0.04)' }}>
      <div style={{
        height: 80, background: hex,
        border: isLight ? '1px solid #E0DDD8' : undefined,
      }} />
      <div style={{ padding: '10px 14px', background: 'white' }}>
        <div style={{ fontWeight: 800, fontSize: 13, color: '#1C1B1A', fontFamily: 'Nunito, sans-serif' }}>{name}</div>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#AAA', marginTop: 1, fontFamily: 'monospace' }}>{hex}</div>
        <div style={{ fontSize: 11, color: '#888', marginTop: 4, lineHeight: 1.4, fontFamily: 'Nunito, sans-serif' }}>{usage}</div>
      </div>
    </div>
  )
}

function ContrastDemo({ anchor, pop, honey, base, text }: { anchor: string; pop: string; honey: string; base: string; text: string }) {
  return (
    <div style={{ borderRadius: 16, overflow: 'hidden', border: '1.5px solid #E4E4E7', fontFamily: 'Nunito, sans-serif' }}>
      {/* Simulated nav */}
      <div style={{ background: 'white', borderBottom: '1px solid #E4E4E7', padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontWeight: 900, fontSize: 15, letterSpacing: '0.05em', color: anchor }}>LAKEVIEW LITTLES</div>
        <div style={{ display: 'flex', gap: 16, fontSize: 12, fontWeight: 700, color: text }}>
          <span>Events</span><span>Resources</span><span>Blog</span>
        </div>
      </div>
      {/* Hero strip */}
      <div style={{ background: anchor, padding: '28px 20px' }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: 4 }}>Chicago's North Side</div>
        <div style={{ fontSize: 22, fontWeight: 900, color: 'white', lineHeight: 1.2, marginBottom: 12 }}>The go-to guide for<br />Lakeview families</div>
        <div style={{ display: 'inline-block', background: pop, color: 'white', fontWeight: 800, fontSize: 13, padding: '8px 18px', borderRadius: 100 }}>
          Find events near you →
        </div>
      </div>
      {/* Card strip */}
      <div style={{ background: base, padding: '16px 20px', display: 'flex', gap: 10 }}>
        {['Story time at the library', 'Best playgrounds', 'New mom meetup'].map((title, i) => (
          <div key={i} style={{ flex: 1, background: 'white', borderRadius: 10, padding: '12px 14px', border: '1px solid #E4E4E7' }}>
            <div style={{ display: 'inline-block', background: i === 0 ? pop : i === 1 ? honey : anchor, color: 'white', fontSize: 9, fontWeight: 800, padding: '2px 8px', borderRadius: 100, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {i === 0 ? 'Event' : i === 1 ? 'Resource' : 'Community'}
            </div>
            <div style={{ fontSize: 12, fontWeight: 800, color: text, lineHeight: 1.3 }}>{title}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PalettePage() {
  return (
    <div style={{ minHeight: '100vh', background: '#F7F8FA', fontFamily: 'Nunito, sans-serif' }}>

      {/* Header */}
      <div style={{
        background: 'white', borderBottom: '1.5px solid #E4E4E7',
        padding: '20px 40px',
        position: 'sticky', top: 0, zIndex: 50,
      }}>
        <Link href="/logo" style={{ fontSize: 13, color: '#999', textDecoration: 'none', fontWeight: 700 }}>
          ← Back to logo workshop
        </Link>
        <div style={{ fontSize: 26, fontWeight: 900, color: '#1C1B1A', marginTop: 4, lineHeight: 1 }}>
          Color Palette Workshop
        </div>
        <div style={{ fontSize: 13, color: '#AAA', marginTop: 3 }}>
          Two directions — same vibe, different anchor
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '32px auto', padding: '0 24px 80px' }}>

        {PALETTES.map((palette) => (
          <div key={palette.name} style={{ marginBottom: 56 }}>
            {/* Palette header */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
              <div style={{ width: 14, height: 14, borderRadius: '50%', background: palette.accent, flexShrink: 0, marginBottom: -1 }} />
              <div style={{ fontSize: 20, fontWeight: 900, color: '#1C1B1A' }}>{palette.name}</div>
            </div>
            <div style={{ fontSize: 14, color: '#888', marginBottom: 24, paddingLeft: 26 }}>{palette.tagline}</div>

            {/* Swatches */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 12, marginBottom: 24 }}>
              {palette.colors.map(c => (
                <Swatch key={c.hex} hex={c.hex} name={c.name} usage={c.usage} />
              ))}
            </div>

            {/* In-context preview */}
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#CCC', marginBottom: 10 }}>
              In context
            </div>
            <ContrastDemo
              anchor={palette.colors[0].hex}
              pop={palette.colors[1].hex}
              honey={palette.colors[2].hex}
              base={palette.colors[5].hex}
              text={palette.colors[7].hex}
            />
          </div>
        ))}

        {/* Age tag section */}
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 20, fontWeight: 900, color: '#1C1B1A', marginBottom: 4 }}>Age Tags</div>
          <div style={{ fontSize: 14, color: '#888', marginBottom: 20 }}>These work with both palettes — soft enough not to fight the anchor color.</div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {AGE_TAGS.map(tag => (
              <div key={tag.label} style={{ borderRadius: 12, overflow: 'hidden', border: '1.5px solid #E4E4E7', width: 130 }}>
                <div style={{ height: 50, background: tag.hex }} />
                <div style={{ padding: '8px 12px', background: 'white' }}>
                  <div style={{ fontWeight: 800, fontSize: 12, color: '#1C1B1A' }}>{tag.label}</div>
                  <div style={{ fontSize: 10, color: '#AAA', fontFamily: 'monospace', marginTop: 1 }}>{tag.hex}</div>
                  <div style={{ fontSize: 10, color: '#999', marginTop: 3 }}>{tag.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
