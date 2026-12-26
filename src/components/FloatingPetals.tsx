import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  rot: number;
  rotSpeed: number;
  tilt: number;
  tiltSpeed: number;
  opacity: number;
  depth: number;
  tintMix: number;
  bx: number;
  by: number;
}

interface FloatingPetalsProps {
  accentColor: string;
}

function parseHexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : clean;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num) || full.length !== 6) {
    return [180, 110, 130];
  }
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function getSafePetalRgb(color: string): [number, number, number] {
  const lower = color.toLowerCase();
  if (lower === "#ffffff" || lower === "#fff") return [186, 196, 210];
  if (lower === "#000000" || lower === "#000" || lower === "#1a1a1a") return [110, 116, 128];
  const [r, g, b] = parseHexToRgb(color);
  // Soften saturation toward pastel white so petals remain airy and subtle
  return [
    Math.round(r * 0.58 + 255 * 0.42),
    Math.round(g * 0.58 + 255 * 0.42),
    Math.round(b * 0.58 + 255 * 0.42),
  ];
}

function createPetal(width: number, height: number, scatterY = true): Petal {
  const depth = 0.45 + Math.random() * 0.55;
  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -20 - Math.random() * 40,
    size: (6 + Math.random() * 7.5) * depth,
    vy: (0.14 + Math.random() * 0.22) * depth,
    vx: (Math.random() - 0.5) * 0.14,
    swayAmp: (0.28 + Math.random() * 0.45) * depth,
    swayFreq: 0.00055 + Math.random() * 0.00065,
    swayPhase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.009,
    tilt: Math.random() * Math.PI * 2,
    tiltSpeed: 0.006 + Math.random() * 0.01,
    opacity: 0.18 + depth * 0.24,
    depth,
    tintMix: Math.random(),
    bx: 0,
    by: 0,
  };
}

/**
 * Lightweight Canvas 2D floating petal particle field.
 * Uses refs (zero React re-renders on scroll/pointer move) with O(P) constant work per frame.
 */
export default function FloatingPetals({ accentColor }: FloatingPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetRgbRef = useRef<[number, number, number]>(getSafePetalRgb(accentColor));

  useEffect(() => {
    targetRgbRef.current = getSafePetalRgb(accentColor);
  }, [accentColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let petals: Petal[] = [];
    let rafId = 0;
    let isRunning = true;
    let lastTime = performance.now();

    const currentRgb: [number, number, number] = [
      targetRgbRef.current[0],
      targetRgbRef.current[1],
      targetRgbRef.current[2],
    ];

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const getPetalCount = (w: number) => (w < 640 ? 12 : w < 1024 ? 18 : 24);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const desired = getPetalCount(width);
      if (petals.length < desired) {
        while (petals.length < desired) {
          petals.push(createPetal(width, height, true));
        }
      } else if (petals.length > desired) {
        petals.length = desired;
      }
    };

    const drawPetalShape = (size: number) => {
      // Soft organic blossom petal silhouette
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.9);
      ctx.bezierCurveTo(size * 0.85, -size * 0.65, size * 0.95, size * 0.45, 0, size * 0.95);
      ctx.bezierCurveTo(-size * 0.95, size * 0.45, -size * 0.85, -size * 0.65, 0, -size * 0.9);
      ctx.closePath();
    };

    const renderFrame = (now: number) => {
      if (!isRunning) return;
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      // Smoothly interpolate petal tint toward current section accent
      const target = targetRgbRef.current;
      const colorEase = Math.min(0.04 * dt, 1);
      currentRgb[0] += (target[0] - currentRgb[0]) * colorEase;
      currentRgb[1] += (target[1] - currentRgb[1]) * colorEase;
      currentRgb[2] += (target[2] - currentRgb[2]) * colorEase;

      const r = Math.round(currentRgb[0]);
      const g = Math.round(currentRgb[1]);
      const b = Math.round(currentRgb[2]);

      // Decay scroll inertia gently
      scrollVelocity *= Math.pow(0.9, dt);
      if (Math.abs(scrollVelocity) < 0.01) scrollVelocity = 0;

      ctx.clearRect(0, 0, width, height);

      const radius = 128;
      const radiusSq = radius * radius;
      const damping = Math.pow(0.92, dt);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];

        // Gentle downward fall + scroll-linked drift (scrolling down guides petals downward)
        const sway = Math.sin(now * p.swayFreq + p.swayPhase) * p.swayAmp;
        p.x += (p.vx + sway + p.bx) * dt;
        p.y += (p.vy + scrollVelocity * 0.22 * p.depth + p.by) * dt;
        p.rot += (p.rotSpeed + scrollVelocity * 0.0008 * p.depth) * dt;
        p.tilt += p.tiltSpeed * dt;

        // Subtle interactive breeze away from cursor
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.1 && distSq < radiusSq) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 0.42 * p.depth;
            p.bx += (dx / dist) * force;
            p.by += (dy / dist) * force;
            p.rot += (dx > 0 ? 0.015 : -0.015) * force;
          }
        }

        p.bx *= damping;
        p.by *= damping;

        // Wrap smoothly around viewport edges
        const pad = 28;
        if (p.y > height + pad) {
          p.y = -pad;
          p.x = Math.random() * width;
          p.bx = 0;
          p.by = 0;
        } else if (p.y < -pad - 20) {
          p.y = height + pad * 0.6;
          p.x = Math.random() * width;
        }
        if (p.x > width + pad) p.x = -pad;
        else if (p.x < -pad) p.x = width + pad;

        // Blend each petal subtly between pure white blush and current accent tint
        const mix = 0.25 + p.tintMix * 0.75;
        const pr = Math.round(255 * (1 - mix) + r * mix);
        const pg = Math.round(252 * (1 - mix) + g * mix);
        const pb = Math.round(253 * (1 - mix) + b * mix);

        const scaleX = 0.45 + Math.abs(Math.cos(p.tilt)) * 0.55;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(scaleX, 1);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = `rgb(${pr}, ${pg}, ${pb})`;
        drawPetalShape(p.size);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const drawStaticFrame = () => {
      const [r, g, b] = targetRgbRef.current;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.opacity * 0.85;
        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        drawPetalShape(p.size);
        ctx.fill();
        ctx.restore();
      }
    };

    const handleScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY;
      lastScrollY = y;
      // Clamp extreme jump deltas (e.g. clicking nav jump links) so drift stays gentle
      const clamped = Math.max(-42, Math.min(42, delta));
      scrollVelocity = Math.max(-18, Math.min(26, scrollVelocity + clamped * 0.28));
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibility = () => {
      if (document.hidden) {
        isRunning = false;
        window.cancelAnimationFrame(rafId);
      } else if (!prefersReduced) {
        isRunning = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();

    if (prefersReduced) {
      drawStaticFrame();
      const handleReducedResize = () => {
        resize();
        drawStaticFrame();
      };
      window.addEventListener("resize", handleReducedResize, { passive: true });
      return () => {
        window.removeEventListener("resize", handleReducedResize);
      };
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      isRunning = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none w-full h-full"
    />
  );
}
