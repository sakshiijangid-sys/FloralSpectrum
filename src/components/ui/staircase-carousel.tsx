"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Flower as FlowerIcon, ImageOff, Maximize2 } from "lucide-react"

/**
 * Staircase Carousel — portrait photos on a staircase. The chosen photo sits
 * level, at full size, with its title beside it; every photo before it steps
 * up a whole storey and every photo after it steps down one, each shrunk a
 * little. Moving slides the strip along on a spring while the photos ease up
 * or down to their new step, and the title pops out as the next one pops in.
 *
 * The strip's spring is computed once and handed to CSS as a `linear()`
 * easing; the steps are plain CSS transitions; the titles are keyframe
 * animations. Nothing runs per frame in JavaScript.
 */

export type StaircaseItem = {
  title: string
  /** Optional fun fact or note shown on the opposite side of the active photo. */
  note?: string
  /** Image URL. Without one the photo is a soft gradient. */
  src?: string
  alt?: string
}

export type StaircaseCarouselProps = {
  items: StaircaseItem[]
  /** Root height. **Must be a definite length.** */
  height?: string
  /** Width of each photo, any CSS length. Photos are 3:4. */
  slideWidth?: string
  /** Scale of every photo that isn't chosen. */
  inactiveScale?: number
  /** How far each side steps, as a fraction of a photo's height. */
  step?: number
  /** Photo corner radius, px. */
  radius?: number
  /** Bounce of the strip's spring, 0 to about 0.5. */
  bounce?: number
  /** Roughly how long the strip takes, seconds. */
  duration?: number
  /** How long a photo takes to change step, seconds. */
  stepDuration?: number
  /** The chosen photo's title, beside it. */
  titles?: boolean
  /** Which side of the active photo the title sits on. */
  titleSide?: "left" | "right"
  /** Title size, any CSS length. */
  titleSize?: string
  /** Vertical placement of desktop title beside the active photo. */
  titleAlign?: "center" | "upper" | "lower"
  /** Optional font style for the title (e.g. "italic"). */
  titleStyle?: React.CSSProperties["fontStyle"]
  /** Show each item's `note` (fun fact) on the opposite side of the active photo. */
  notes?: boolean
  /** Optional small eyebrow label above each note. */
  noteLabel?: string
  controls?: boolean
  /** Subtle frosted prev/next edge arrows revealed on hover/focus. */
  sideArrows?: boolean
  /** Show a quiet keyboard/click hint on hover/focus on desktop. */
  showHint?: boolean
  background?: string
  /** Text, dots and buttons. Defaults to the theme's foreground. */
  color?: string
  fontFamily?: string
  /** A stylesheet to load for `fontFamily`. Nothing loads by default. */
  fontHref?: string | null
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  /** Clicking the photo that's already chosen. */
  onSelect?: (item: StaircaseItem, index: number) => void
  ariaLabel?: string
  className?: string
}

// #region motion
/** Which step photo i stands on: -1 a storey up (before), 0 level, 1 a storey down (after). */
export function stepOf(i: number, active: number): number {
  return i < active ? -1 : i > active ? 1 : 0
}

/** Photo i's transform, in the pen's order: translate, then scale. */
export function slideTransform(i: number, active: number, step: number, inactiveScale: number): string {
  const s = stepOf(i, active)
  return "translateY(" + s * step * 100 + "%) scale(" + (s === 0 ? 1 : inactiveScale) + ")"
}

export function springAt(t: number, bounce: number, duration: number): number {
  const zeta = 1 - Math.min(Math.max(bounce, 0), 0.9)
  const w = (2 * Math.PI) / Math.max(duration, 0.05)
  if (zeta >= 1) return 1 - Math.exp(-w * t) * (1 + w * t)
  const wd = w * Math.sqrt(1 - zeta * zeta)
  return 1 - Math.exp(-zeta * w * t) * (Math.cos(wd * t) + ((zeta * w) / wd) * Math.sin(wd * t))
}

const SPRING_CACHE = new Map<string, { easing: string; ms: number }>()

/** The spring as a CSS easing, sampled until its envelope is within 0.1%. Cached globally in O(1). */
export function springEasing(bounce: number, duration: number, samples = 48): { easing: string; ms: number } {
  const key = bounce + "|" + duration + "|" + samples
  const hit = SPRING_CACHE.get(key)
  if (hit) return hit
  const zeta = 1 - Math.min(Math.max(bounce, 0), 0.9)
  const w = (2 * Math.PI) / Math.max(duration, 0.05)
  const T = Math.log(1000) / (zeta * w)
  const pts: string[] = []
  for (let k = 0; k <= samples; k++) {
    const v = k === samples ? 1 : springAt((k / samples) * T, bounce, duration)
    pts.push(+v.toFixed(4) + "")
  }
  const result = { easing: "linear(" + pts.join(", ") + ")", ms: Math.round(T * 1000) }
  SPRING_CACHE.set(key, result)
  return result
}

export function clampIndex(i: number, n: number): number {
  return n <= 0 ? 0 : Math.min(Math.max(Math.round(i), 0), n - 1)
}
// #endregion

function SlideImage({
  src,
  alt,
  priority = false,
  near = false,
}: {
  src: string
  alt: string
  priority?: boolean
  near?: boolean
}) {
  const imgRef = React.useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = React.useState(false)
  const [error, setError] = React.useState(false)

  React.useLayoutEffect(() => {
    setError(false)
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true)
    } else {
      setLoaded(false)
    }
  }, [src])

  if (error) {
    return (
      <span className="stc-fallback" aria-hidden="true">
        <ImageOff className="w-6 h-6 opacity-45" />
        <span className="stc-fallback-text">{alt}</span>
      </span>
    )
  }

  return (
    <>
      {!loaded && (
        <span className="stc-shimmer" aria-hidden="true">
          <FlowerIcon className="w-6 h-6 opacity-25 stc-spin" />
        </span>
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        draggable={false}
        loading={priority || near ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : near ? "auto" : "low"}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.25s ease",
        }}
      />
    </>
  )
}

const CSS =
  // isolate: side text stays cleanly scoped above the root's background
  ".stc-root{position:relative;isolation:isolate;overflow:hidden;display:grid;place-items:center;width:100%;" +
  "color:var(--color-foreground,#262626);user-select:none;-webkit-user-select:none;touch-action:pan-y;" +
  "outline:none;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}" +
  ".stc-root:focus-visible{box-shadow:inset 0 0 0 2px var(--color-primary,#171717)}" +
  ".stc-stage{position:relative}" +
  ".stc-strip{display:flex;width:max-content}" +
  ".stc-slide{position:relative;flex-shrink:0;display:block;margin:0;padding:0;border:0;aspect-ratio:3/4;overflow:hidden;" +
  "cursor:pointer;will-change:transform;background:color-mix(in oklab,currentColor 8%,rgba(255,255,255,0.8));" +
  "box-shadow:0 14px 30px -12px rgba(0,0,0,.18);-webkit-tap-highlight-color:transparent}" +
  ".stc-slide[aria-current]{z-index:2;box-shadow:0 26px 52px -14px rgba(0,0,0,.26),0 0 0 1px rgba(255,255,255,.7)}" +
  ".stc-slide:focus-visible{outline:2px solid currentColor;outline-offset:4px}" +
  ".stc-slide>img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;object-position:center;pointer-events:none;transform:none}" +
  ".stc-expand{position:absolute;top:10px;right:10px;width:28px;height:28px;border-radius:999px;display:grid;place-items:center;" +
  "background:rgba(255,255,255,0.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);" +
  "border:1px solid rgba(255,255,255,0.8);box-shadow:0 2px 10px rgba(0,0,0,.12);opacity:0;transform:scale(0.86);" +
  "transition:opacity 0.25s ease,transform 0.25s cubic-bezier(0.16,1,0.3,1);pointer-events:none}" +
  ".stc-slide[aria-current]:hover .stc-expand,.stc-slide[aria-current]:focus-visible .stc-expand{opacity:1;transform:scale(1)}" +
  ".stc-shimmer{position:absolute;inset:0;display:grid;place-items:center;" +
  "background:linear-gradient(120deg,rgba(255,255,255,.55) 25%,color-mix(in oklab,currentColor 7%,rgba(255,255,255,.8)) 50%,rgba(255,255,255,.55) 75%);" +
  "background-size:220% 100%;animation:stc-shimmer 1.8s ease-in-out infinite}" +
  ".stc-spin{animation:stc-spin 9s linear infinite}" +
  "@keyframes stc-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}" +
  "@keyframes stc-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}" +
  ".stc-fallback{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:12px;" +
  "background:color-mix(in oklab,currentColor 6%,rgba(245,245,244,0.95));text-align:center}" +
  ".stc-fallback-text{font-size:11px;font-style:italic;opacity:.7;line-height:1.25}" +
  ".stc-titles{position:absolute;left:100%;top:0;bottom:0;margin-left:24px;z-index:3;pointer-events:none;width:clamp(190px,26vw,360px)}" +
  ".stc-titles[data-side='left']{left:auto;right:100%;margin-left:0;margin-right:24px}" +
  ".stc-title{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:flex-start;" +
  "font-weight:500;line-height:1.05;letter-spacing:-0.015em;text-align:left;transform-origin:0 50%}" +
  ".stc-titles[data-side='left'] .stc-title{justify-content:flex-end;text-align:right;transform-origin:100% 50%}" +
  ".stc-titles[data-align='upper'] .stc-title{align-items:flex-start;padding-top:10px}" +
  ".stc-titles[data-align='lower'] .stc-title{align-items:flex-end;padding-bottom:14px}" +
  ".stc-titles[data-side='left'][data-align='lower'] .stc-title{transform-origin:100% 85%}" +
  ".stc-titles[data-side='right'][data-align='upper'] .stc-title{transform-origin:0 15%}" +
  ".stc-notes{position:absolute;left:100%;top:0;bottom:0;margin-left:24px;z-index:3;pointer-events:none;width:clamp(170px,22vw,280px)}" +
  ".stc-notes[data-side='left']{left:auto;right:100%;margin-left:0;margin-right:24px}" +
  ".stc-note{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;justify-content:flex-start;padding-top:12px;" +
  "text-align:left;transform-origin:0 18%}" +
  ".stc-notes[data-side='left'] .stc-note{justify-content:flex-end;padding-top:0;padding-bottom:14px;align-items:flex-end;text-align:right;transform-origin:100% 85%}" +
  ".stc-note-label{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-sans,ui-sans-serif,system-ui,sans-serif);" +
  "font-size:10px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;opacity:0.65;margin-bottom:6px}" +
  ".stc-note-dot{width:5px;height:5px;border-radius:999px;background:currentColor;flex-shrink:0}" +
  ".stc-note-text{font-family:var(--font-sans,ui-sans-serif,system-ui,sans-serif);font-size:13px;line-height:1.5;" +
  "font-style:italic;font-weight:500;color:#44403c}" +
  // Subtle edge hover arrows
  ".stc-edge-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:5;width:40px;height:40px;border-radius:999px;" +
  "display:grid;place-items:center;background:rgba(255,255,255,0.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);" +
  "border:1px solid color-mix(in oklab,currentColor 16%,rgba(255,255,255,0.7));color:inherit;cursor:pointer;" +
  "box-shadow:0 6px 20px rgba(0,0,0,.09);opacity:0;transition:opacity 0.25s ease,transform 0.22s ease,background-color 0.2s ease}" +
  ".stc-edge-arrow[data-dir='prev']{left:14px}" +
  ".stc-edge-arrow[data-dir='next']{right:14px}" +
  ".stc-root:hover .stc-edge-arrow:not(:disabled),.stc-root:focus-within .stc-edge-arrow:not(:disabled){opacity:0.92}" +
  ".stc-edge-arrow:hover:not(:disabled){opacity:1;background:rgba(255,255,255,0.96);transform:translateY(-50%) scale(1.06)}" +
  ".stc-edge-arrow:active:not(:disabled){transform:translateY(-50%) scale(0.94)}" +
  ".stc-edge-arrow:disabled{opacity:0 !important;pointer-events:none}" +
  ".stc-edge-arrow:focus-visible{outline:2px solid currentColor;outline-offset:2px;opacity:1}" +
  // Quiet keyboard/click hint shown softly on desktop hover/focus
  ".stc-hint{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:3;pointer-events:none;" +
  "font-family:var(--font-sans,ui-sans-serif,system-ui,sans-serif);font-size:10px;letter-spacing:0.2em;text-transform:uppercase;" +
  "font-weight:600;opacity:0;padding:4px 12px;border-radius:999px;background:rgba(255,255,255,0.68);" +
  "backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);transition:opacity 0.3s ease;white-space:nowrap}" +
  ".stc-root:hover .stc-hint,.stc-root:focus-within .stc-hint{opacity:0.72}" +
  // On mobile, tuck the larger name and fun fact cleanly centered above/below the gallery with no overlap.
  "@media (max-width:640px){" +
  ".stc-mobile-header{display:block;position:absolute;top:22px;left:16px;right:16px;text-align:center;z-index:3;pointer-events:none;min-height:44px}" +
  ".stc-mobile-footer{display:block;position:absolute;bottom:20px;left:20px;right:20px;text-align:center;z-index:3;pointer-events:none;min-height:54px}" +
  ".stc-titles,.stc-notes,.stc-hint{display:none}" +
  ".stc-edge-arrow{width:34px;height:34px;opacity:0.7}" +
  ".stc-edge-arrow[data-dir='prev']{left:8px}" +
  ".stc-edge-arrow[data-dir='next']{right:8px}" +
  ".stc-m-title{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:500;line-height:1.1;transform-origin:50% 50%}" +
  ".stc-m-note{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;transform-origin:50% 50%}" +
  "}" +
  "@media (min-width:641px){.stc-mobile-header,.stc-mobile-footer{display:none}}" +
  "@keyframes stc-in{from{opacity:0;transform:scale(.68);filter:blur(2px)}to{opacity:1;transform:scale(1);filter:blur(0)}}" +
  "@keyframes stc-out{from{opacity:1;transform:scale(1);filter:blur(0)}to{opacity:0;transform:scale(.68);filter:blur(2px)}}" +
  ".stc-controls{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:4;display:flex;" +
  "align-items:center;gap:14px;padding:0 8px;border-radius:999px;" +
  "background:rgba(255,255,255,0.72);" +
  "border:1px solid color-mix(in oklab,currentColor 16%,transparent);" +
  "-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);" +
  "box-shadow:0 4px 14px rgba(0,0,0,.08),0 1px 2px rgba(0,0,0,.06)}" +
  ".stc-btn{display:grid;place-items:center;margin:0;padding:8px;border:0;border-radius:999px;background:none;" +
  "color:inherit;cursor:pointer;transition:opacity .2s,transform .2s}" +
  ".stc-btn:disabled{opacity:.3;cursor:default}" +
  ".stc-btn:not(:disabled):active{transform:scale(.88)}" +
  ".stc-btn:focus-visible,.stc-dot:focus-visible{outline:2px solid currentColor;outline-offset:2px}" +
  ".stc-dots{min-width:120px;display:flex;justify-content:center;align-items:center;gap:8px}" +
  ".stc-dot{position:relative;width:8px;height:8px;margin:0;padding:0;border:0;border-radius:999px;" +
  "background:currentColor;opacity:.3;cursor:pointer;transition:width .3s,opacity .3s}" +
  ".stc-dot::after{content:\"\";position:absolute;inset:-10px -4px}" +
  ".stc-dot[aria-current]{width:28px;opacity:1}" +
  ".stc-count{font-size:13px;font-weight:600;letter-spacing:0.08em;font-variant-numeric:tabular-nums}" +
  ".stc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  "@media (prefers-reduced-motion:reduce){.stc-strip,.stc-slide{transition:none !important}" +
  ".stc-title,.stc-note,.stc-m-title,.stc-m-note,.stc-shimmer,.stc-spin{animation:none !important}" +
  ".stc-title[data-out],.stc-note[data-out],.stc-m-title[data-out],.stc-m-note[data-out]{display:none}.stc-dot,.stc-btn,.stc-edge-arrow{transition:none}}"

let styleInjected = false
function ensureStylesheet() {
  if (styleInjected || typeof document === "undefined") return
  if (document.getElementById("stc-shared-styles")) {
    styleInjected = true
    return
  }
  const el = document.createElement("style")
  el.id = "stc-shared-styles"
  el.textContent = CSS
  document.head.appendChild(el)
  styleInjected = true
}

const pad = (n: number) => (n < 10 ? "0" + n : "" + n)

const blank = (i: number) => {
  const h = (i * 47 + 200) % 360
  return "linear-gradient(160deg, hsl(" + h + " 30% 80%), hsl(" + ((h + 40) % 360) + " 26% 58%))"
}

export default function StaircaseCarousel({
  items,
  height = "100svh",
  slideWidth = "clamp(120px, 20vw, 240px)",
  inactiveScale = 0.8,
  step = 1,
  radius = 0,
  bounce = 0.1,
  duration = 0.8,
  stepDuration = 0.6,
  titles = true,
  titleSide = "right",
  titleSize = "20px",
  titleAlign = "center",
  titleStyle,
  notes = false,
  noteLabel = "Fun Fact",
  controls = true,
  sideArrows = false,
  showHint = false,
  color,
  background = "color-mix(in oklab, var(--color-foreground, #000) 7%, var(--color-background, #fff))",
  fontFamily = '"Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif',
  fontHref = null,
  index,
  defaultIndex = 2,
  onIndexChange,
  onSelect,
  ariaLabel = "Photo carousel",
  className = "",
}: StaircaseCarouselProps) {
  const n = items.length
  const [inner, setInner] = React.useState(clampIndex(index ?? defaultIndex, n))
  const active = index == null ? clampIndex(inner, n) : clampIndex(index, n)
  const strip = React.useMemo(() => springEasing(bounce, duration), [bounce, duration])
  const pop = React.useMemo(() => springEasing(0.2, 0.8), [])
  const swipe = React.useRef({ id: -1, x: 0, done: false })
  const wheelLock = React.useRef(0)

  React.useLayoutEffect(() => {
    ensureStylesheet()
  }, [])

  // Track which slides have entered the active viewport window so off-screen images aren't fetched early
  const loadedWindowRef = React.useRef<Set<number>>(new Set())
  for (let d = -4; d <= 4; d++) {
    const idx = active + d
    if (idx >= 0 && idx < n) loadedWindowRef.current.add(idx)
  }

  // The title/note on show plus any still popping out. Keys only ever grow, so an
  // item that comes back while its old self is leaving gets a fresh element.
  const seq = React.useRef(0)
  const [shown, setShown] = React.useState([{ key: 0, i: active, out: false }])
  React.useEffect(() => {
    setShown((list) => {
      const cur = list.find((t) => !t.out)
      if (cur && cur.i === active) return list
      seq.current += 1
      return [...list.map((t) => ({ ...t, out: true })), { key: seq.current, i: active, out: false }]
    })
    const t = window.setTimeout(() => setShown((list) => list.filter((x) => !x.out)), pop.ms)
    return () => window.clearTimeout(t)
  }, [active, pop.ms])

  React.useEffect(() => {
    if (!fontHref) return
    const exists = Array.from(document.querySelectorAll("link[rel=stylesheet]")).some(
      (l) => (l as HTMLLinkElement).href === fontHref,
    )
    if (exists) return
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = fontHref
    link.setAttribute("data-staircase-font", "")
    document.head.appendChild(link)
  }, [fontHref])

  const go = (i: number) => {
    const next = clampIndex(i, n)
    if (next === active) return
    setInner(next)
    onIndexChange?.(next)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    let to = -1
    if (e.key === "ArrowRight" || e.key === "ArrowDown") to = active + 1
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") to = active - 1
    else if (e.key === "Home") to = 0
    else if (e.key === "End") to = n - 1
    else return
    e.preventDefault()
    go(to)
  }

  const onWheel = (e: React.WheelEvent) => {
    // Allow horizontal trackpad swipes without hijacking vertical page scroll
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) return
    const now = Date.now()
    if (now - wheelLock.current < 320) return
    wheelLock.current = now
    go(active + (e.deltaX > 0 ? 1 : -1))
  }

  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { id: e.pointerId, x: e.clientX, done: false }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const s = swipe.current
    if (s.id !== e.pointerId || s.done) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 40) {
      s.done = true
      go(active + (dx < 0 ? 1 : -1))
    }
  }
  const onPointerEnd = () => {
    swipe.current.id = -1
    window.setTimeout(() => {
      swipe.current.done = false
    }, 0)
  }

  const stepTransition = "transform " + stepDuration * 1000 + "ms ease-in-out, box-shadow " + stepDuration * 1000 + "ms ease"
  const current = items[active]
  const noteSide = titleSide === "left" ? "right" : "left"

  return (
    <div
      className={"stc-root " + className}
      style={{ height, background, color, fontFamily }}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      {titles ? (
        <div className="stc-mobile-header" aria-hidden="true" style={{ fontSize: "clamp(24px, 7vw, 30px)" }}>
          {shown.map((t) => (
            <div
              key={t.key}
              className="stc-m-title"
              data-out={t.out ? "" : undefined}
              style={{
                fontStyle: titleStyle,
                animation: (t.out ? "stc-out " : "stc-in ") + pop.ms + "ms " + pop.easing + " both",
              }}
            >
              {items[t.i]?.title}
            </div>
          ))}
        </div>
      ) : null}

      <div className="stc-stage" style={{ width: slideWidth, ["--stc-w" as string]: slideWidth } as React.CSSProperties}>
        <div
          className="stc-strip"
          style={{
            transform: "translateX(calc(" + -active + " * var(--stc-w)))",
            transition: "transform " + strip.ms + "ms " + strip.easing,
          }}
        >
          {items.map((item, i) => {
            const isActive = i === active
            return (
              <button
                key={i}
                type="button"
                className="stc-slide"
                aria-label={
                  i + 1 + " of " + n + ": " + item.title + (isActive && onSelect ? " (open details)" : "")
                }
                aria-current={isActive ? "true" : undefined}
                tabIndex={isActive ? 0 : -1}
                onClick={() => {
                  if (swipe.current.done) return
                  if (isActive) onSelect?.(item, i)
                  else go(i)
                }}
                style={{
                  width: slideWidth,
                  borderRadius: radius,
                  transform: slideTransform(i, active, step, inactiveScale),
                  transition: stepTransition,
                  background: item.src ? undefined : blank(i),
                }}
              >
                {item.src && loadedWindowRef.current.has(i) ? (
                  <SlideImage
                    src={item.src}
                    alt={item.alt ?? item.title}
                    priority={isActive}
                    near={Math.abs(i - active) === 1}
                  />
                ) : null}
                {isActive && onSelect ? (
                  <span className="stc-expand" aria-hidden="true">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                ) : null}
              </button>
            )
          })}
        </div>

        {titles ? (
          <div className="stc-titles" data-side={titleSide} data-align={titleAlign} aria-hidden="true" style={{ fontSize: titleSize }}>
            {shown.map((t) => (
              <div
                key={t.key}
                className="stc-title"
                data-out={t.out ? "" : undefined}
                style={{
                  fontStyle: titleStyle,
                  animation: (t.out ? "stc-out " : "stc-in ") + pop.ms + "ms " + pop.easing + " both",
                }}
              >
                {items[t.i]?.title}
              </div>
            ))}
          </div>
        ) : null}

        {notes ? (
          <div className="stc-notes" data-side={noteSide} aria-hidden="true">
            {shown.map((t) => {
              const note = items[t.i]?.note
              if (!note) return null
              return (
                <div
                  key={t.key}
                  className="stc-note"
                  data-out={t.out ? "" : undefined}
                  style={{
                    animation: (t.out ? "stc-out " : "stc-in ") + pop.ms + "ms " + pop.easing + " both",
                  }}
                >
                  {noteLabel ? (
                    <span className="stc-note-label">
                      <span className="stc-note-dot" />
                      {noteLabel}
                    </span>
                  ) : null}
                  <p className="stc-note-text">{note}</p>
                </div>
              )
            })}
          </div>
        ) : null}
      </div>

      {notes ? (
        <div className="stc-mobile-footer" aria-hidden="true">
          {shown.map((t) => {
            const note = items[t.i]?.note
            if (!note) return null
            return (
              <div
                key={t.key}
                className="stc-m-note"
                data-out={t.out ? "" : undefined}
                style={{
                  animation: (t.out ? "stc-out " : "stc-in ") + pop.ms + "ms " + pop.easing + " both",
                }}
              >
                {noteLabel ? (
                  <span className="stc-note-label">
                    <span className="stc-note-dot" />
                    {noteLabel}
                  </span>
                ) : null}
                <p className="stc-note-text">{note}</p>
              </div>
            )
          })}
        </div>
      ) : null}

      {sideArrows && n > 1 ? (
        <>
          <button
            type="button"
            className="stc-edge-arrow"
            data-dir="prev"
            aria-label="Previous flower"
            disabled={active <= 0}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => go(active - 1)}
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="stc-edge-arrow"
            data-dir="next"
            aria-label="Next flower"
            disabled={active >= n - 1}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => go(active + 1)}
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </>
      ) : null}

      {showHint ? (
        <div className="stc-hint" aria-hidden="true">
          ← → keys · click center photo for details
        </div>
      ) : null}

      {controls && n > 1 ? (
        <div className="stc-controls" onPointerDown={(e) => e.stopPropagation()}>
          <button type="button" className="stc-btn" aria-label="Previous slide" disabled={active <= 0} onClick={() => go(active - 1)}>
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="stc-dots">
            {n > 14 ? (
              <span className="stc-count">
                {pad(active + 1)} / {pad(n)}
              </span>
            ) : (
              items.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  className="stc-dot"
                  aria-label={"Go to slide " + (i + 1) + ": " + item.title}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => go(i)}
                />
              ))
            )}
          </div>
          <button type="button" className="stc-btn" aria-label="Next slide" disabled={active >= n - 1} onClick={() => go(active + 1)}>
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <div className="stc-sr" aria-live="polite" aria-atomic="true">
        {current ? "Slide " + (active + 1) + " of " + n + ": " + current.title + (current.note ? ". " + current.note : "") : ""}
      </div>
    </div>
  )
}
