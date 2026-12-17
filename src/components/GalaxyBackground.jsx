import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect, useMemo } from "react";

/* ────────────────────────────────────────────────────────────
   STAR FIELD — hundreds of scattered dots with depth
   Each star: position, size, depth (parallax strength),
   twinkle speed, and color (white / soft blue / warm cream)
   ──────────────────────────────────────────────────────────── */

const STAR_COUNT = 140;

// Deterministic pseudo-random (so SSR / re-render is stable)
function seededRand(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const STARS = Array.from({ length: STAR_COUNT }, (_, i) => {
  const r = seededRand(i + 1);
  return {
    x: seededRand(i * 7 + 1) * 100,        // 0–100 %
    y: seededRand(i * 13 + 2) * 100,       // 0–100 %
    size: 1 + seededRand(i * 3 + 3) * 2.5, // 1–3.5 px
    depth: 0.3 + seededRand(i * 5 + 4) * 1.4, // parallax
    twinkleDur: 2 + seededRand(i * 11 + 5) * 4,
    twinkleDelay: seededRand(i * 17 + 6) * 5,
    color:
      r < 0.75
        ? "rgba(255, 255, 255, 0.9)"       // white
        : r < 0.92
          ? "rgba(180, 200, 255, 0.85)"      // soft blue
          : "rgba(237, 223, 224, 0.85)",     // warm blush accent
  };
});

function GalaxyBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 22 });

  useEffect(() => {
    const onMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <div className="galaxy-background absolute inset-0 overflow-hidden pointer-events-none">
      {/* ── Deep galaxy gradient base ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 30% 20%, #1a1f3a 0%, #0d1126 35%, #050714 70%, #000000 100%)",
        }}
      />

      {/* ── Nebula glow — subtle purple/blue wash ── */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 75% 70%, rgba(80, 60, 140, 0.35), transparent 70%), radial-gradient(ellipse 40% 50% at 20% 80%, rgba(40, 80, 160, 0.25), transparent 70%)",
        }}
      />

      {/* ── Distant galaxy core glow (top-right) ── */}
      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(140, 120, 220, 0.5), rgba(60, 40, 140, 0.2) 50%, transparent 80%)",
        }}
      />

      {/* ── Stars ── */}
      {STARS.map((s, i) => (
        <Star key={i} {...s} smoothX={smoothX} smoothY={smoothY} />
      ))}

      {/* ── A few bright "hero" sparkles that pulse bigger ── */}
      {HERO_SPARKLES.map((s, i) => (
        <HeroSparkle key={`h-${i}`} {...s} smoothX={smoothX} smoothY={smoothY} />
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Individual Star — twinkles + parallax
   ──────────────────────────────────────────────────────────── */
function Star({ x, y, size, depth, twinkleDur, twinkleDelay, color, smoothX, smoothY }) {
  // Parallax movement with mouse
  const moveX = useTransform(smoothX, [-1, 1], [-30 * depth, 30 * depth]);
  const moveY = useTransform(smoothY, [-1, 1], [-30 * depth, 30 * depth]);

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        top: `${y}%`,
        background: color,
        boxShadow: `0 0 ${size * 3}px ${color}`,
        x: moveX,
        y: moveY,
      }}
      animate={{
        opacity: [0.3, 1, 0.5, 0.9, 0.3],
        scale: [1, 1.4, 1, 1.2, 1],
      }}
      transition={{
        duration: twinkleDur,
        delay: twinkleDelay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* ────────────────────────────────────────────────────────────
   Larger hero sparkles — brighter, bigger twinkle
   ──────────────────────────────────────────────────────────── */
const HERO_SPARKLES = [
  { x: 15, y: 25, size: 5, depth: 1.4, color: "rgba(255,255,255,1)" },
  { x: 78, y: 18, size: 4, depth: 1.2, color: "rgba(200,210,255,1)" },
  { x: 88, y: 62, size: 6, depth: 1.6, color: "rgba(255,255,255,1)" },
  { x: 42, y: 75, size: 4, depth: 1.0, color: "rgba(237,223,224,1)" },
  { x: 62, y: 45, size: 5, depth: 1.3, color: "rgba(220,225,255,1)" },
];

function HeroSparkle({ x, y, size, depth, color, smoothX, smoothY }) {
  const moveX = useTransform(smoothX, [-1, 1], [-50 * depth, 50 * depth]);
  const moveY = useTransform(smoothY, [-1, 1], [-50 * depth, 50 * depth]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        x: moveX,
        y: moveY,
      }}
    >
      {/* Cross-shaped star flare */}
      <motion.div
        className="relative"
        style={{ width: size * 4, height: size * 4 }}
        animate={{ rotate: 360, opacity: [0.6, 1, 0.6] }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        {/* Vertical bar */}
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 rounded-full"
          style={{
            width: 1.5,
            height: "100%",
            background: `linear-gradient(to bottom, transparent, ${color}, transparent)`,
          }}
        />
        {/* Horizontal bar */}
        <div
          className="absolute top-1/2 left-0 -translate-y-1/2 rounded-full"
          style={{
            height: 1.5,
            width: "100%",
            background: `linear-gradient(to right, transparent, ${color}, transparent)`,
          }}
        />
        {/* Core dot */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: size,
            height: size,
            background: color,
            boxShadow: `0 0 ${size * 3}px ${color}, 0 0 ${size * 6}px ${color}`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

export default GalaxyBackground;