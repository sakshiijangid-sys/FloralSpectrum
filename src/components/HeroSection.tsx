import { useMemo, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { FLOWER_SECTIONS, type ColorSection, type Flower } from "../constants";
import { getOptimizedImageUrl } from "./FlowerCard";
import FlowerDetailModal from "./FlowerDetailModal";

interface OrbitalFlower {
  flower: Flower;
  section: ColorSection;
  accent: string;
  angleDeg: number;
  leftPct: number;
  topPct: number;
}

const RING_COUNT = 15;

function getSectionAccent(section: ColorSection): string {
  if (section.id === "white") return "#94A3B8";
  if (section.id === "black") return "#334155";
  return section.color;
}

function buildRingItems(radiusPct: number, sectionOffset: number, flowerOffset: number): OrbitalFlower[] {
  const items: OrbitalFlower[] = [];
  const totalSections = FLOWER_SECTIONS.length;

  for (let i = 0; i < RING_COUNT; i++) {
    const section = FLOWER_SECTIONS[(i + sectionOffset) % totalSections];
    const flowerIndex = (Math.floor(i / 2) * 3 + flowerOffset + i) % section.flowers.length;
    const flower = section.flowers[flowerIndex];
    const angleRad = (i / RING_COUNT) * 2 * Math.PI;
    const angleDeg = (i * 360) / RING_COUNT;

    items.push({
      flower,
      section,
      accent: getSectionAccent(section),
      angleDeg,
      leftPct: 50 + radiusPct * Math.cos(angleRad),
      topPct: 50 + radiusPct * Math.sin(angleRad),
    });
  }

  return items;
}

function OrbitalBloomImage({
  item,
  size,
  quality = 72,
  interactive = false,
  onSelect,
}: {
  key?: string;
  item: OrbitalFlower;
  size: number;
  quality?: number;
  interactive?: boolean;
  onSelect?: () => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const src = getOptimizedImageUrl(item.flower.image, size, size, quality);

  const visual = (
    <div
      className={`relative w-full h-full rounded-full overflow-hidden shadow-md ring-2 ring-white/85 transition-transform duration-500 ease-out ${
        interactive ? "group-hover:scale-125 group-hover:shadow-xl" : ""
      }`}
      style={{ backgroundColor: `${item.accent}24` }}
    >
      {!error && (
        <img
          src={src}
          alt={interactive ? item.flower.name : ""}
          aria-hidden={!interactive}
          loading={interactive ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={interactive ? "high" : "low"}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      {error && (
        <div
          className="w-full h-full"
          style={{
            background: `radial-gradient(circle at 35% 35%, #ffffff 0%, ${item.accent}55 60%, ${item.accent}aa 100%)`,
          }}
        />
      )}
    </div>
  );

  if (interactive) {
    return (
      <button
        type="button"
        onClick={onSelect}
        title={`${item.flower.name} — ${item.section.name}`}
        aria-label={`Inspect ${item.flower.name}`}
        className="group relative z-10 w-full h-full rounded-full cursor-pointer pointer-events-auto focus-visible:outline-2 focus-visible:outline-offset-2 border-0 bg-transparent p-0"
        style={{ outlineColor: item.accent }}
      >
        {visual}
      </button>
    );
  }

  return <div className="relative z-10 w-full h-full">{visual}</div>;
}

interface HeroSectionProps {
  currentColor: string;
}

export default function HeroSection({ currentColor }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Duyvenvoorde counter-rotating concentric scroll motion seeded with asymmetric initial angles
  const outerRotate = useTransform(smoothProgress, [0, 1], [28.7, 112]);
  const middleRotate = useTransform(smoothProgress, [0, 1], [-16.8, -88]);
  const innerRotate = useTransform(smoothProgress, [0, 1], [13.6, 128]);
  const copyOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.72]);

  // 3 concentric orbital rings of 15 curated blooms each (exact radii: 54%, 40%, 25%)
  const outerRing = useMemo(() => buildRingItems(54, 0, 1), []);
  const middleRing = useMemo(() => buildRingItems(40, 3, 4), []);
  const innerRing = useMemo(() => buildRingItems(25, 6, 7), []);

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const selected = selectedIdx !== null ? innerRing[selectedIdx] : null;

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] sm:h-[112svh] md:h-[122svh] min-h-[540px] flex items-center justify-center overflow-hidden"
    >
      {/* Concentric Orbital Flower Rings (inspired by duyvenvoorde.nl) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(600px,168vw,1380px)] sm:w-[clamp(760px,128vw,1380px)] md:w-[min(106vw,1360px)] aspect-square pointer-events-none select-none">
        {/* Outer Ring — radius 54%, 15 blooms, size 12%, blur 5px, rotates CW */}
        <motion.div
          className="absolute inset-0 pointer-events-none will-change-transform"
          style={{
            zIndex: 10,
            rotate: prefersReducedMotion ? 28.7 : outerRotate,
          }}
          aria-hidden="true"
        >
          <motion.div
            className="w-full h-full relative"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { repeat: Infinity, duration: 180, ease: "linear" }
            }
          >
            {outerRing.map((item, i) => (
              <div
                key={`outer-${i}-${item.flower.name}`}
                className="absolute"
                style={{
                  left: `${item.leftPct.toFixed(4)}%`,
                  top: `${item.topPct.toFixed(4)}%`,
                  width: "12%",
                  height: "12%",
                  transform: "translate(-50%, -50%)",
                  filter: "blur(5px)",
                }}
              >
                <OrbitalBloomImage item={item} size={96} quality={60} />
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Middle Ring — radius 40%, 15 blooms, size 9%, blur 3px, rotates CCW */}
        <motion.div
          className="absolute inset-0 pointer-events-none will-change-transform"
          style={{
            zIndex: 9,
            rotate: prefersReducedMotion ? -16.8 : middleRotate,
          }}
          aria-hidden="true"
        >
          <motion.div
            className="w-full h-full relative"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { repeat: Infinity, duration: 140, ease: "linear" }
            }
          >
            {middleRing.map((item, i) => (
              <div
                key={`mid-${i}-${item.flower.name}`}
                className="absolute"
                style={{
                  left: `${item.leftPct.toFixed(4)}%`,
                  top: `${item.topPct.toFixed(4)}%`,
                  width: "9%",
                  height: "9%",
                  transform: "translate(-50%, -50%)",
                  filter: "blur(3px)",
                }}
              >
                <OrbitalBloomImage item={item} size={128} quality={68} />
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Inner Ring — radius 25%, 15 crisp blooms, size 6%, blur 0px, radiating color rays, rotates CW */}
        <motion.div
          className="absolute inset-0 pointer-events-none will-change-transform"
          style={{
            zIndex: 8,
            rotate: prefersReducedMotion ? 13.6 : innerRotate,
          }}
        >
          <motion.div
            className="w-full h-full relative"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { repeat: Infinity, duration: 115, ease: "linear" }
            }
          >
            {innerRing.map((item, i) => (
              <div
                key={`inner-${i}-${item.flower.name}`}
                className="absolute"
                style={{
                  left: `${item.leftPct.toFixed(4)}%`,
                  top: `${item.topPct.toFixed(4)}%`,
                  width: "6%",
                  height: "6%",
                  transform: "translate(-50%, -50%)",
                }}
              >
                <OrbitalBloomImage
                  item={item}
                  size={180}
                  quality={78}
                  interactive
                  onSelect={() => setSelectedIdx(i)}
                />
                {/* Radiating chromatic ray behind each inner-ring flower */}
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[2px] w-[125%] pointer-events-none"
                  style={{
                    color: item.accent,
                    background:
                      "linear-gradient(to right, currentColor 50%, transparent 100%)",
                    transform: `translate(-50%, -50%) rotate(${item.angleDeg}deg) translate(90%, 90%)`,
                  }}
                />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Centered Editorial Copy locked dead-center inside the orbital core */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={prefersReducedMotion ? undefined : { opacity: copyOpacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center text-center w-[min(78vw,460px)] px-3 sm:px-6 py-4 rounded-full pointer-events-none"
      >
        {/* Soft radial veil ensures crisp legibility across mobile and narrow viewports */}
        <div
          aria-hidden="true"
          className="absolute -inset-6 sm:-inset-12 -z-10 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.68) 50%, rgba(255,255,255,0) 76%)",
          }}
        />

        <h1 className="font-serif italic text-[clamp(1.75rem,4.8vw,4.35rem)] leading-[1.06] tracking-tight">
          The Soft <br />
          <span
            className="not-italic font-fleur text-[clamp(2.25rem,6.4vw,5.4rem)] font-normal tracking-wide transition-colors duration-1000 inline-block mt-1 leading-[1.05]"
            style={{ color: currentColor, fontFamily: '"Fleur De Leah", cursive' }}
          >
            Elegance of Blooms
          </span>
        </h1>
      </motion.div>

      <FlowerDetailModal
        isOpen={selected !== null}
        flower={selected?.flower ?? null}
        section={selected?.section ?? null}
        index={selectedIdx ?? 0}
        total={innerRing.length}
        onClose={() => setSelectedIdx(null)}
        onPrev={() =>
          setSelectedIdx((prev) =>
            prev !== null ? (prev - 1 + innerRing.length) % innerRing.length : null
          )
        }
        onNext={() =>
          setSelectedIdx((prev) =>
            prev !== null ? (prev + 1) % innerRing.length : null
          )
        }
      />
    </section>
  );
}
