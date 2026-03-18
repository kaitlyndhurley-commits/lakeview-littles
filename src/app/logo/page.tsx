'use client'

import { useState } from 'react'
import Link from 'next/link'

/* ────────────────────────────────────────────────────────
   BRAND COLORS
──────────────────────────────────────────────────────── */
const F  = '#7B3F6E'  // berry — primary anchor
const CO = '#E8634A'  // terracotta-coral — pop/CTAs
const TL = '#7BA8C4'  // lake blue — water

/* ────────────────────────────────────────────────────────
   6-POINTED STAR PATHS (Chicago flag star)
──────────────────────────────────────────────────────── */
// Large mark · center (50,50) · outer r=44 · inner r=24
const STAR6_LARGE =
  '50,6 62,29.22 88.1,28 74,50 88.1,72 62,70.78 50,94 38,70.78 11.9,72 26,50 11.9,28 38,29.22'

// Small star in the sky · center (82,15) · outer r=11 · inner r=5.8
const STAR6_SKY =
  '82,4 84.75,10.24 91.53,9.5 87.5,15 91.53,20.5 84.75,19.76 82,26 79.25,19.76 72.47,20.5 76.5,15 72.47,9.5 79.25,10.24'

// Tiny decorative star · center (50,87) · outer r=5 · inner r=2.7
const STAR6_TINY =
  '50,82 51.35,84.66 54.33,84.5 52.7,87 54.33,89.5 51.35,89.34 50,92 48.65,89.34 45.67,89.5 47.3,87 45.67,84.5 48.65,84.66'

/* ────────────────────────────────────────────────────────
   ICON MARKS
──────────────────────────────────────────────────────── */

/** A: CTA-style circular roundel */
function MarkRoundel({ px = 80 }: { px?: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="47" fill={F} />
      <circle cx="50" cy="50" r="39" fill="none" stroke="white" strokeWidth="3.5" />
      <text
        x="50" y="61" textAnchor="middle" fill="white"
        fontSize="30" fontWeight="900" fontFamily="Nunito, sans-serif" letterSpacing="-1"
      >LL</text>
      <polygon points={STAR6_TINY} fill={CO} />
    </svg>
  )
}

/** B: Chicago flag star */
function MarkStar({ px = 80 }: { px?: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 100 100" fill="none">
      <polygon points={STAR6_LARGE} fill={CO} />
      <circle cx="50" cy="50" r="16" fill={F} />
      <text
        x="50" y="55" textAnchor="middle" fill="white"
        fontSize="11" fontWeight="900" fontFamily="Nunito, sans-serif"
      >LL</text>
    </svg>
  )
}

/**
 * C: Star in the sky above the Chicago skyline (the hybrid).
 * Buildings: Willis Tower stepped setbacks, John Hancock tapered w/ X-brace,
 * Navy Pier Ferris Wheel — all recognizable Chicago landmarks.
 */
function MarkLakefront({ px = 80 }: { px?: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 100 100" fill="none">

      {/* ── Chicago flag star floating in the sky ── */}
      <polygon points={STAR6_SKY} fill={CO} />

      {/* ── Far-left background buildings ── */}
      <rect x="2"  y="69" width="5"  height="9"  rx="1" fill={F} />
      <rect x="8"  y="65" width="3"  height="13" rx="1" fill={F} />

      {/* ── Willis Tower — the stepped setback silhouette ── */}
      {/* Base: widest section */}
      <rect x="13" y="48" width="14" height="30" rx="1" fill={F} />
      {/* Setback 1 */}
      <rect x="14" y="40" width="12" height="8"  rx="1" fill={F} />
      {/* Setback 2 */}
      <rect x="16" y="32" width="8"  height="8"  rx="1" fill={F} />
      {/* Twin antenna spires — the most recognizable part */}
      <rect x="16" y="19" width="3"  height="13" rx="1" fill={F} />
      <rect x="21" y="19" width="3"  height="13" rx="1" fill={F} />

      {/* ── Mid filler buildings ── */}
      <rect x="29" y="62" width="4"  height="16" rx="1" fill={F} />
      <rect x="34" y="57" width="3"  height="21" rx="1" fill={F} />

      {/* ── John Hancock — tapered with the iconic X-brace ── */}
      {/* Tapered body: wider at bottom, narrower at top */}
      <polygon points="39,78 53,78 50,40 42,40" fill={F} />
      {/* The X — what makes it unmistakably the Hancock */}
      <line x1="39" y1="78" x2="50" y2="40" stroke="white" strokeWidth="1.3" />
      <line x1="53" y1="78" x2="42" y2="40" stroke="white" strokeWidth="1.3" />
      {/* Twin antennas */}
      <rect x="43" y="33" width="2"  height="7"  rx="0.5" fill={F} />
      <rect x="48" y="33" width="2"  height="7"  rx="0.5" fill={F} />

      {/* ── Small buildings between Hancock and Ferris Wheel ── */}
      <rect x="55" y="67" width="4"  height="11" rx="1" fill={F} />
      <rect x="60" y="63" width="3"  height="15" rx="1" fill={F} />
      <rect x="64" y="69" width="3"  height="9"  rx="1" fill={F} />

      {/* ── Navy Pier Ferris Wheel ── */}
      {/* Filled circle base */}
      <circle cx="83" cy="60" r="10" fill={F} />
      {/* 8 spokes via 4 diameter lines (white on dark green) */}
      <line x1="73"    y1="60"    x2="93"    y2="60"    stroke="white" strokeWidth="0.9" />
      <line x1="83"    y1="50"    x2="83"    y2="70"    stroke="white" strokeWidth="0.9" />
      <line x1="75.93" y1="52.93" x2="90.07" y2="67.07" stroke="white" strokeWidth="0.9" />
      <line x1="90.07" y1="52.93" x2="75.93" y2="67.07" stroke="white" strokeWidth="0.9" />
      {/* Hub */}
      <circle cx="83" cy="60" r="2" fill="white" />
      {/* Support legs to ground */}
      <line x1="79" y1="70" x2="77" y2="78" stroke={F} strokeWidth="1.8" />
      <line x1="87" y1="70" x2="89" y2="78" stroke={F} strokeWidth="1.8" />

      {/* ── Lake Michigan ── */}
      <path
        d="M 0 78 C 15 73 30 83 50 78 C 70 73 85 83 100 78 L 100 95 L 0 95 Z"
        fill={TL} opacity="0.85"
      />
    </svg>
  )
}

/** Parametric lakefront mark — accepts custom colors for palette comparisons */
function MarkLakefrontColored({ px = 80, anchor, pop, water }: { px?: number; anchor: string; pop: string; water: string }) {
  return (
    <svg width={px} height={px} viewBox="0 0 100 100" fill="none">
      <polygon points={STAR6_SKY} fill={pop} />
      <rect x="2"  y="69" width="5"  height="9"  rx="1" fill={anchor} />
      <rect x="8"  y="65" width="3"  height="13" rx="1" fill={anchor} />
      <rect x="13" y="48" width="14" height="30" rx="1" fill={anchor} />
      <rect x="14" y="40" width="12" height="8"  rx="1" fill={anchor} />
      <rect x="16" y="32" width="8"  height="8"  rx="1" fill={anchor} />
      <rect x="16" y="19" width="3"  height="13" rx="1" fill={anchor} />
      <rect x="21" y="19" width="3"  height="13" rx="1" fill={anchor} />
      <rect x="29" y="62" width="4"  height="16" rx="1" fill={anchor} />
      <rect x="34" y="57" width="3"  height="21" rx="1" fill={anchor} />
      <polygon points="39,78 53,78 50,40 42,40" fill={anchor} />
      <line x1="39" y1="78" x2="50" y2="40" stroke="white" strokeWidth="1.3" />
      <line x1="53" y1="78" x2="42" y2="40" stroke="white" strokeWidth="1.3" />
      <rect x="43" y="33" width="2"  height="7"  rx="0.5" fill={anchor} />
      <rect x="48" y="33" width="2"  height="7"  rx="0.5" fill={anchor} />
      <rect x="55" y="67" width="4"  height="11" rx="1" fill={anchor} />
      <rect x="60" y="63" width="3"  height="15" rx="1" fill={anchor} />
      <rect x="64" y="69" width="3"  height="9"  rx="1" fill={anchor} />
      <circle cx="83" cy="60" r="10" fill={anchor} />
      <line x1="73"    y1="60"    x2="93"    y2="60"    stroke="white" strokeWidth="0.9" />
      <line x1="83"    y1="50"    x2="83"    y2="70"    stroke="white" strokeWidth="0.9" />
      <line x1="75.93" y1="52.93" x2="90.07" y2="67.07" stroke="white" strokeWidth="0.9" />
      <line x1="90.07" y1="52.93" x2="75.93" y2="67.07" stroke="white" strokeWidth="0.9" />
      <circle cx="83" cy="60" r="2" fill="white" />
      <line x1="79" y1="70" x2="77" y2="78" stroke={anchor} strokeWidth="1.8" />
      <line x1="87" y1="70" x2="89" y2="78" stroke={anchor} strokeWidth="1.8" />
      <path d="M 0 78 C 15 73 30 83 50 78 C 70 73 85 83 100 78 L 100 95 L 0 95 Z" fill={water} opacity="0.85" />
    </svg>
  )
}

/** D: Chicago skyline — identifiable buildings only, no star.
 * Willis Tower, John Hancock, Navy Pier Ferris Wheel + lake.
 */
function MarkSkyline({ px = 80 }: { px?: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 100 100" fill="none">

      {/* ── Far-left small buildings ── */}
      <rect x="2"  y="66" width="6"  height="16" rx="1" fill={F} />
      <rect x="9"  y="61" width="4"  height="21" rx="1" fill={F} />
      <rect x="14" y="64" width="3"  height="18" rx="1" fill={F} />

      {/* ── Willis Tower ── */}
      {/* Base */}
      <rect x="18" y="50" width="16" height="32" rx="1" fill={F} />
      {/* Setback 1 */}
      <rect x="19" y="42" width="14" height="8"  rx="1" fill={F} />
      {/* Setback 2 */}
      <rect x="21" y="34" width="10" height="8"  rx="1" fill={F} />
      {/* Twin spires */}
      <rect x="21" y="18" width="3.5" height="16" rx="1" fill={F} />
      <rect x="27.5" y="18" width="3.5" height="16" rx="1" fill={F} />

      {/* ── Mid buildings ── */}
      <rect x="36" y="58" width="4"  height="24" rx="1" fill={F} />
      <rect x="41" y="52" width="4"  height="30" rx="1" fill={F} />
      <rect x="46" y="59" width="3"  height="23" rx="1" fill={F} />

      {/* ── John Hancock ── */}
      {/* Tapered polygon */}
      <polygon points="51,82 67,82 64,40 54,40" fill={F} />
      {/* X-brace */}
      <line x1="51" y1="82" x2="64" y2="40" stroke="white" strokeWidth="1.4" />
      <line x1="67" y1="82" x2="54" y2="40" stroke="white" strokeWidth="1.4" />
      {/* Antennas */}
      <rect x="55" y="32" width="2.5" height="8"  rx="0.5" fill={F} />
      <rect x="62" y="32" width="2.5" height="8"  rx="0.5" fill={F} />

      {/* ── Small buildings right of Hancock ── */}
      <rect x="69" y="63" width="4"  height="19" rx="1" fill={F} />

      {/* ── Navy Pier Ferris Wheel ── */}
      <circle cx="84" cy="63" r="12" fill={F} />
      {/* Spokes */}
      <line x1="72"    y1="63"    x2="96"    y2="63"    stroke="white" strokeWidth="1"   />
      <line x1="84"    y1="51"    x2="84"    y2="75"    stroke="white" strokeWidth="1"   />
      <line x1="75.51" y1="54.51" x2="92.49" y2="71.49" stroke="white" strokeWidth="1"  />
      <line x1="92.49" y1="54.51" x2="75.51" y2="71.49" stroke="white" strokeWidth="1"  />
      {/* Hub */}
      <circle cx="84" cy="63" r="2.5" fill="white" />
      {/* Support legs */}
      <line x1="80" y1="75" x2="78" y2="82" stroke={F} strokeWidth="2"   />
      <line x1="88" y1="75" x2="90" y2="82" stroke={F} strokeWidth="2"   />

      {/* ── Lake Michigan ── */}
      <path
        d="M 0 82 C 15 77 30 87 50 82 C 70 77 85 87 100 82 L 100 100 L 0 100 Z"
        fill={TL} opacity="0.85"
      />
    </svg>
  )
}

/* ────────────────────────────────────────────────────────
   WORDMARKS — 4 typographic styles
──────────────────────────────────────────────────────── */

function WordmarkRoundel({ dark }: { dark: boolean }) {
  return (
    <div style={{ fontFamily: 'Nunito, sans-serif', lineHeight: 1.1 }}>
      <div style={{
        fontSize: '0.5em', fontWeight: 800, letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: dark ? 'rgba(255,255,255,0.55)' : '#A87098',
      }}>LAKEVIEW</div>
      <div style={{
        fontSize: '1em', fontWeight: 900, letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: dark ? '#fff' : F,
      }}>LITTLES</div>
    </div>
  )
}

function WordmarkStar({ dark }: { dark: boolean }) {
  return (
    <div style={{ fontFamily: 'Nunito, sans-serif', lineHeight: 1.2 }}>
      <div style={{ fontSize: '0.55em', fontWeight: 700, color: dark ? 'rgba(255,255,255,0.6)' : '#666' }}>
        Lakeview
      </div>
      <div style={{ fontSize: '1em', fontWeight: 900, color: dark ? '#fff' : F }}>
        Littles
      </div>
    </div>
  )
}

function WordmarkSkyline({ dark }: { dark: boolean }) {
  return (
    <div style={{ fontFamily: 'Nunito, sans-serif', lineHeight: 1.1 }}>
      <div style={{
        fontSize: '0.5em', fontWeight: 800, letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: dark ? 'rgba(255,255,255,0.55)' : '#A87098',
      }}>LAKEVIEW</div>
      <div style={{
        fontSize: '1em', fontWeight: 900, letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: dark ? '#fff' : F,
      }}>LITTLES</div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────
   FULL LOGO LOCKUPS — mark + wordmark
──────────────────────────────────────────────────────── */
type Size = 'icon' | 'nav' | 'hero'
const PX: Record<Size, number> = { icon: 32, nav: 38, hero: 80 }
const EM: Record<Size, string> = { icon: '10px', nav: '13.5px', hero: '28px' }

function FullLogoRoundel({ size, dark }: { size: Size; dark: boolean }) {
  const px = PX[size]
  if (size === 'icon') return <MarkRoundel px={px} />
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: px * 0.28, fontSize: EM[size] }}>
      <MarkRoundel px={px} />
      <WordmarkRoundel dark={dark} />
    </div>
  )
}

function FullLogoStar({ size, dark }: { size: Size; dark: boolean }) {
  const px = PX[size]
  if (size === 'icon') return <MarkStar px={px} />
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: px * 0.28, fontSize: EM[size] }}>
      <MarkStar px={px} />
      <WordmarkStar dark={dark} />
    </div>
  )
}

function FullLogoLakefront({ size, dark }: { size: Size; dark: boolean }) {
  const px = PX[size]
  if (size === 'icon') return <MarkLakefront px={px} />
  if (size === 'hero') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, fontSize: EM[size] }}>
        <WordmarkSkyline dark={dark} />
        <MarkLakefront px={px} />
      </div>
    )
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: px * 0.28, fontSize: EM[size] }}>
      <MarkLakefront px={px} />
      <WordmarkSkyline dark={dark} />
    </div>
  )
}

function FullLogoSkyline({ size, dark }: { size: Size; dark: boolean }) {
  const px = PX[size]
  if (size === 'icon') return <MarkSkyline px={px} />
  if (size === 'hero') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, fontSize: EM[size] }}>
        <WordmarkSkyline dark={dark} />
        <MarkSkyline px={px} />
      </div>
    )
  }
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: px * 0.28, fontSize: EM[size] }}>
      <MarkSkyline px={px} />
      <WordmarkSkyline dark={dark} />
    </div>
  )
}

/* ────────────────────────────────────────────────────────
   PREVIEW BOX
──────────────────────────────────────────────────────── */
function PreviewBox({
  label, bg, border, children,
}: {
  label: string; bg: string; border?: string; children: React.ReactNode
}) {
  return (
    <div>
      <div style={{
        fontSize: 10.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
        color: '#AAA', fontFamily: 'Nunito, sans-serif', marginBottom: 6,
      }}>{label}</div>
      <div style={{
        background: bg, border: border ?? 'none', borderRadius: 12,
        padding: '22px 28px', display: 'flex', alignItems: 'center',
        justifyContent: 'center', minHeight: 92,
      }}>
        {children}
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────
   CONCEPT CARD
──────────────────────────────────────────────────────── */
type ConceptCardProps = {
  letter: string; name: string; tagline: string
  chicagoNote: string; kidNote: string
  accent: string; dark: boolean
  sizes: { size: Size; element: React.ReactNode }[]
}

function ConceptCard({ letter, name, tagline, chicagoNote, kidNote, accent, dark, sizes }: ConceptCardProps) {
  return (
    <div style={{
      background: 'white', border: '1.5px solid #E4E4E7', borderRadius: 20,
      overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
    }}>
      {/* Header */}
      <div style={{ background: accent, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 42, height: 42, borderRadius: '50%', background: 'rgba(255,255,255,0.22)',
          flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: 22, color: 'white',
        }}>{letter}</div>
        <div>
          <div style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 900, fontSize: 18, color: 'white' }}>{name}</div>
          <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.78)', marginTop: 1 }}>{tagline}</div>
        </div>
      </div>

      {/* Notes */}
      <div style={{ display: 'flex', borderBottom: '1px solid #F0F0F0' }}>
        <div style={{ flex: 1, padding: '14px 20px', borderRight: '1px solid #F0F0F0' }}>
          <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#BFBFBF', marginBottom: 4 }}>Chicago because</div>
          <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: 12.5, color: '#555', lineHeight: 1.45 }}>{chicagoNote}</div>
        </div>
        <div style={{ flex: 1, padding: '14px 20px' }}>
          <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#BFBFBF', marginBottom: 4 }}>Kid-friendly because</div>
          <div style={{ fontFamily: 'Nunito, sans-serif', fontSize: 12.5, color: '#555', lineHeight: 1.45 }}>{kidNote}</div>
        </div>
      </div>

      {/* Previews */}
      <div style={{ padding: '20px 24px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {sizes.map(({ size, element }) => (
          <PreviewBox
            key={size}
            label={size === 'icon' ? 'Icon only (favicon / app icon)' : size === 'nav' ? 'Navigation bar' : 'Hero / large format'}
            bg={size === 'icon' ? '#F4F4F5' : dark ? F : '#F7F8FA'}
            border={size === 'icon' || !dark ? '1.5px solid #EAEAEE' : undefined}
          >
            {element}
          </PreviewBox>
        ))}
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────────────────
   PAGE
──────────────────────────────────────────────────────── */
export default function LogoWorkshopPage() {
  const [dark, setDark] = useState(false)

  return (
    <div style={{ minHeight: '100vh', background: '#F7F8FA', fontFamily: 'Nunito, sans-serif' }}>

      {/* Sticky header */}
      <div style={{
        background: 'white', borderBottom: '1.5px solid #E4E4E7',
        padding: '20px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'sticky', top: 0, zIndex: 50,
      }}>
        <div>
          <Link href="/" style={{ fontSize: 13, color: '#999', textDecoration: 'none', fontWeight: 700 }}>
            ← Back to site
          </Link>
          <div style={{ fontSize: 26, fontWeight: 900, color: F, marginTop: 4, lineHeight: 1 }}>
            Logo Workshop <span style={{ fontSize: 14, fontWeight: 600, color: '#AAA' }}>v2</span>
          </div>
          <div style={{ fontSize: 13, color: '#AAA', marginTop: 3 }}>
            Proper Chicago buildings now: Willis Tower · John Hancock · Navy Pier Ferris Wheel
          </div>
        </div>

        {/* Dark toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#666' }}>Dark bg preview</span>
          <button
            onClick={() => setDark(!dark)}
            style={{
              width: 50, height: 28, borderRadius: 14, border: 'none', cursor: 'pointer',
              background: dark ? F : '#D1D5DB', position: 'relative', transition: 'background 0.2s',
            }}
          >
            <div style={{
              width: 22, height: 22, borderRadius: '50%', background: 'white',
              position: 'absolute', top: 3, left: dark ? 25 : 3, transition: 'left 0.18s',
              boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
            }} />
          </button>
          <span style={{ fontSize: 12, fontWeight: 800, color: dark ? F : '#CCC', minWidth: 28 }}>
            {dark ? 'ON' : 'OFF'}
          </span>
        </div>
      </div>

      {/* Landmark key */}
      <div style={{
        maxWidth: 1120, margin: '24px auto 0', padding: '0 24px',
        display: 'flex', gap: 24, alignItems: 'center',
      }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Buildings in the skyline:</span>
        {[
          { label: 'Willis Tower', note: 'stepped setbacks + twin spires' },
          { label: 'John Hancock', note: 'tapered + X cross-brace' },
          { label: 'Navy Pier Ferris Wheel', note: 'circle + 8 spokes' },
        ].map(({ label, note }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: F }} />
            <span style={{ fontSize: 12, color: '#444', fontWeight: 700 }}>{label}</span>
            <span style={{ fontSize: 11, color: '#999' }}>({note})</span>
          </div>
        ))}
      </div>

      {/* Concept grid */}
      <div style={{
        maxWidth: 1120, margin: '20px auto 0', padding: '0 24px 60px',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: 28,
      }}>

        <ConceptCard
          letter="A"
          name="The Roundel"
          tagline="CTA station sign — transit badge"
          chicagoNote="The circular badge format is Chicago transit DNA. Every L stop has one. Still a strong symbol even if not the L train literally."
          kidNote="Circles are the friendliest shape. Bold chunky 'LL' inside. Tiny coral Chicago star at the bottom adds a wink."
          accent={F}
          dark={dark}
          sizes={[
            { size: 'icon',  element: <FullLogoRoundel size="icon"  dark={false} /> },
            { size: 'nav',   element: <FullLogoRoundel size="nav"   dark={dark}  /> },
            { size: 'hero',  element: <FullLogoRoundel size="hero"  dark={dark}  /> },
          ]}
        />

        <ConceptCard
          letter="B"
          name="Chicago Star"
          tagline="The city flag star, made playful"
          chicagoNote="Four of these six-pointed stars are on the Chicago flag. They're on fire trucks, police badges, park signs — it IS Chicago."
          kidNote="Stars are universally loved by kids. The coral is warm and energetic. Green circle center gives it personality."
          accent={CO}
          dark={dark}
          sizes={[
            { size: 'icon',  element: <FullLogoStar size="icon"  dark={false} /> },
            { size: 'nav',   element: <FullLogoStar size="nav"   dark={dark}  /> },
            { size: 'hero',  element: <FullLogoStar size="hero"  dark={dark}  /> },
          ]}
        />

        <ConceptCard
          letter="C"
          name="Star Over the Skyline"
          tagline="The flag star floating above the lakefront"
          chicagoNote="The Chicago star in the sky above the real Chicago skyline: Willis Tower stepped setbacks, Hancock with the X, the Ferris Wheel. It's a scene."
          kidNote="Feels like a little illustrated postcard of the city. The coral star pops like a shooting star. Buildings with windows feel storybook, not corporate."
          accent={TL}
          dark={dark}
          sizes={[
            { size: 'icon',  element: <FullLogoLakefront size="icon"  dark={false} /> },
            { size: 'nav',   element: <FullLogoLakefront size="nav"   dark={dark}  /> },
            { size: 'hero',  element: <FullLogoLakefront size="hero"  dark={dark}  /> },
          ]}
        />

        <ConceptCard
          letter="D"
          name="Chicago Skyline"
          tagline="Just the lakefront view — no star"
          chicagoNote="Willis Tower (stepped setbacks + twin spires), John Hancock (tapered with the X-brace), Navy Pier Ferris Wheel, Lake Michigan. Clean and iconic."
          kidNote="Mini city illustrations feel storybook. The teal lake grounds it geographically. This IS the view you see from Lakeview going south."
          accent="#9B8AFC"
          dark={dark}
          sizes={[
            { size: 'icon',  element: <FullLogoSkyline size="icon"  dark={false} /> },
            { size: 'nav',   element: <FullLogoSkyline size="nav"   dark={dark}  /> },
            { size: 'hero',  element: <FullLogoSkyline size="hero"  dark={dark}  /> },
          ]}
        />

      </div>

      {/* ── Palette Comparison: Star Over the Skyline ── */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px 60px' }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#AAA', marginBottom: 8 }}>
          Color Palette Comparison — C: Star Over the Skyline
        </div>
        <div style={{ fontSize: 22, fontWeight: 900, color: '#1C1B1A', marginBottom: 4 }}>Which palette feels right?</div>
        <div style={{ fontSize: 14, color: '#888', marginBottom: 28 }}>Same mark, two different vibes.</div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

          {/* Option 1 — Warm Navy */}
          {(() => {
            const A = '#1B3A5C', PO = '#E8634A', W = '#7BA8C4'
            return (
              <div style={{ background: 'white', border: '1.5px solid #E4E4E7', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
                <div style={{ background: A, padding: '16px 22px' }}>
                  <div style={{ fontWeight: 900, fontSize: 16, color: 'white' }}>Option 1 — Warm Navy</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>"I have my life together and I'm fun at dinner parties"</div>
                </div>
                <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #F0F0F0' }}>
                  {[
                    { hex: A,         label: 'Anchor' },
                    { hex: PO,        label: 'Pop' },
                    { hex: W,         label: 'Lake' },
                    { hex: '#F2C46D', label: 'Honey' },
                    { hex: '#FAFAF5', label: 'Base', border: true },
                  ].map(({ hex, label, border }) => (
                    <div key={hex} style={{ flex: 1 }}>
                      <div style={{ height: 36, background: hex, border: border ? '1px solid #E4E4E7' : undefined }} />
                      <div style={{ padding: '4px 6px', fontSize: 9, fontWeight: 700, color: '#AAA', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {/* Nav */}
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#CCC', marginBottom: 8 }}>Navigation bar</div>
                    <div style={{ background: '#FAFAF5', border: '1.5px solid #EAEAEE', borderRadius: 10, padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <MarkLakefrontColored px={38} anchor={A} pop={PO} water={W} />
                        <div style={{ fontFamily: 'Nunito, sans-serif', lineHeight: 1.1 }}>
                          <div style={{ fontSize: 6.5, fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#4A7A9E' }}>LAKEVIEW</div>
                          <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: A }}>LITTLES</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Hero */}
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#CCC', marginBottom: 8 }}>Hero / large</div>
                    <div style={{ background: '#FAFAF5', border: '1.5px solid #EAEAEE', borderRadius: 10, padding: '24px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                      <div style={{ fontFamily: 'Nunito, sans-serif', lineHeight: 1.1, textAlign: 'center' }}>
                        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#4A7A9E' }}>LAKEVIEW</div>
                        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: A }}>LITTLES</div>
                      </div>
                      <MarkLakefrontColored px={100} anchor={A} pop={PO} water={W} />
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}

          {/* Option 2 — Berry */}
          {(() => {
            const A = '#7B3F6E', PO = '#E8634A', W = '#8BAF8A'
            return (
              <div style={{ background: 'white', border: '1.5px solid #E4E4E7', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.05)' }}>
                <div style={{ background: A, padding: '16px 22px' }}>
                  <div style={{ fontWeight: 900, fontSize: 16, color: 'white' }}>Option 2 — Berry</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>"I have a kid on my hip and a strong opinion about playgrounds"</div>
                </div>
                <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid #F0F0F0' }}>
                  {[
                    { hex: A,         label: 'Anchor' },
                    { hex: PO,        label: 'Pop' },
                    { hex: W,         label: 'Sage' },
                    { hex: '#F2C46D', label: 'Honey' },
                    { hex: '#FAFAF5', label: 'Base', border: true },
                  ].map(({ hex, label, border }) => (
                    <div key={hex} style={{ flex: 1 }}>
                      <div style={{ height: 36, background: hex, border: border ? '1px solid #E4E4E7' : undefined }} />
                      <div style={{ padding: '4px 6px', fontSize: 9, fontWeight: 700, color: '#AAA', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {/* Nav */}
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#CCC', marginBottom: 8 }}>Navigation bar</div>
                    <div style={{ background: '#FAFAF5', border: '1.5px solid #EAEAEE', borderRadius: 10, padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <MarkLakefrontColored px={38} anchor={A} pop={PO} water={W} />
                        <div style={{ fontFamily: 'Nunito, sans-serif', lineHeight: 1.1 }}>
                          <div style={{ fontSize: 6.5, fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#A87098' }}>LAKEVIEW</div>
                          <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: A }}>LITTLES</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Hero */}
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#CCC', marginBottom: 8 }}>Hero / large</div>
                    <div style={{ background: '#FAFAF5', border: '1.5px solid #EAEAEE', borderRadius: 10, padding: '24px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                      <div style={{ fontFamily: 'Nunito, sans-serif', lineHeight: 1.1, textAlign: 'center' }}>
                        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#A87098' }}>LAKEVIEW</div>
                        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '0.08em', textTransform: 'uppercase', color: A }}>LITTLES</div>
                      </div>
                      <MarkLakefrontColored px={100} anchor={A} pop={PO} water={W} />
                    </div>
                  </div>
                </div>
              </div>
            )
          })()}

        </div>
      </div>

      <div style={{ textAlign: 'center', padding: '0 24px 50px', color: '#C0C0C8', fontSize: 13 }}>
        Pick a direction → we'll tighten it and drop it into the nav
      </div>
    </div>
  )
}
