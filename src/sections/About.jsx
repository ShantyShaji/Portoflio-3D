import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Code2,
  Palette,
  MonitorSmartphone,
  ArrowUpRight,
} from "lucide-react";

function About() {
  const [exploded, setExploded] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.4 });

  // Auto-explode when scrolled into view
  useEffect(() => {
    if (isInView && !exploded) {
      const t = setTimeout(() => setExploded(true), 600);
      return () => clearTimeout(t);
    }
  }, [isInView, exploded]);

  const highlights = [
    {
      icon: <Code2 size={22} />,
      title: "Clean Code",
      description:
        "Building maintainable and scalable frontend applications.",
    },
    {
      icon: <Palette size={22} />,
      title: "Creative Design",
      description:
        "Turning creative concepts into beautiful user interfaces.",
    },
    {
      icon: <MonitorSmartphone size={22} />,
      title: "Responsive UI",
      description:
        "Creating seamless experiences across different devices.",
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 px-6 overflow-hidden transition-colors duration-[1500ms]"
      style={{
        backgroundColor: exploded ? "#050714" : "#000000",
      }}
    >
      {/* ── Background layers: only visible after explosion ── */}
      <AnimatePresence>
        {exploded && (
          <motion.div
            key="bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute inset-0 pointer-events-none"
          >
            {/* Blue nebula glow */}
            <div className="absolute top-20 left-1/4 w-96 h-96
              bg-[#3B3B5E]/30 blur-[140px] rounded-full" />
            <div className="absolute bottom-20 right-1/4 w-96 h-96
              bg-[#1a2a6c]/25 blur-[150px] rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2
              -translate-y-1/2 w-[500px] h-[500px]
              bg-[#EDDFE0]/5 blur-[160px] rounded-full" />

            {/* Scattered white stars — static field */}
            <StarField />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative max-w-7xl mx-auto">

        {/* ═══════════════════════════════════════════
            STAGE — meteoroid or revealed content
            ═══════════════════════════════════════════ */}
        <div className="relative min-h-[520px] flex items-center justify-center">

          <AnimatePresence mode="wait">
            {!exploded ? (
              /* ── METEOROID STAGE ── */
              <motion.div
                key="meteor"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.5 }}
                transition={{ duration: 0.5 }}
                onClick={() => setExploded(true)}
                className="flex flex-col items-center justify-center
                cursor-pointer select-none py-16"
              >
                <BigMeteoroid />
                <motion.p
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  className="mt-14 text-[#EDDFE0]/60 text-xs
                  tracking-[4px] uppercase text-center"
                >
                  ✦ Tap to reveal ✦
                </motion.p>
              </motion.div>
            ) : (
              /* ── REVEALED CONTENT ── */
              <RevealedContent highlights={highlights} />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BIG METEOROID — centered, glowing, floating rock
   ═══════════════════════════════════════════════════════════════ */
function BigMeteoroid() {
  return (
    <motion.div
      animate={{
        y: [0, -18, 0, 12, 0],
        rotate: [0, 8, -6, 10, 0],
      }}
      transition={{
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative"
    >
      {/* Outer starlight glow */}
      <div className="absolute inset-0 rounded-full
        bg-gradient-to-tr from-[#EDDFE0]/30 via-[#B7B7B7]/15 to-[#3B3B5E]/40
        blur-3xl scale-[2]" />

      {/* Halo ring */}
      <div className="absolute -inset-8 rounded-full
        border border-[#EDDFE0]/20
        animate-pulse" />

      {/* Meteoroid body */}
      <div
        className="relative w-56 h-56 md:w-64 md:h-64
        bg-gradient-to-br from-[#4a4a52] via-[#2a2a30] to-[#0a0a14]
        shadow-[inset_-16px_-16px_40px_rgba(0,0,0,0.85),inset_8px_8px_24px_rgba(237,223,224,0.18),0_0_80px_rgba(237,223,224,0.35)]"
        style={{
          borderRadius: "42% 58% 63% 37% / 45% 42% 58% 55%",
        }}
      >
        {/* Craters */}
        <div className="absolute top-10 left-14 w-10 h-10 rounded-full
          bg-[#0a0a14]
          shadow-[inset_3px_3px_8px_rgba(0,0,0,0.95),inset_-2px_-2px_4px_rgba(237,223,224,0.12)]" />
        <div className="absolute bottom-14 right-10 w-12 h-12 rounded-full
          bg-[#0a0a14]
          shadow-[inset_3px_3px_10px_rgba(0,0,0,0.95),inset_-2px_-2px_4px_rgba(237,223,224,0.12)]" />
        <div className="absolute top-24 right-20 w-6 h-6 rounded-full
          bg-[#0a0a14] opacity-90" />
        <div className="absolute bottom-20 left-10 w-4 h-4 rounded-full
          bg-[#0a0a14] opacity-80" />

        {/* Glowing veins */}
        <div className="absolute bottom-10 left-14 w-16 h-[2px]
          bg-[#EDDFE0]/70 rounded-full
          shadow-[0_0_10px_#EDDFE0]" />
        <div className="absolute top-16 right-16 w-10 h-[2px]
          bg-[#EDDFE0]/50 rounded-full
          shadow-[0_0_8px_#EDDFE0]
          rotate-45" />
      </div>

      {/* Orbiting sparkle 1 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
      >
        <div className="absolute -top-3 left-1/2 w-2.5 h-2.5 rounded-full
          bg-[#F5F5F7] shadow-[0_0_14px_#F5F5F7]" />
      </motion.div>

      {/* Orbiting sparkle 2 */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
      >
        <div className="absolute top-1/2 -right-4 w-2 h-2 rounded-full
          bg-[#EDDFE0] shadow-[0_0_10px_#EDDFE0]" />
      </motion.div>

      {/* Orbiting sparkle 3 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
      >
        <div className="absolute -bottom-2 left-1/3 w-1.5 h-1.5 rounded-full
          bg-[#B7B7B7] shadow-[0_0_8px_#B7B7B7]" />
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   STARFIELD — static + twinkling scattered stars
   ═══════════════════════════════════════════════════════════════ */
function StarField() {
  // Generate stars once
  const stars = useRef(
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2,
      dur: 2 + Math.random() * 4,
      delay: Math.random() * 5,
    }))
  ).current;

  return (
    <>
      {stars.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-[#F5F5F7]"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            boxShadow: `0 0 ${s.size * 4}px rgba(245,245,247,0.8)`,
          }}
          animate={{
            opacity: [0.2, 0.9, 0.4, 1, 0.2],
          }}
          transition={{
            duration: s.dur,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   EXPLOSION BURST — 60 particles exploding outward
   ═══════════════════════════════════════════════════════════════ */
function ExplosionBurst() {
  const particles = useRef(
    Array.from({ length: 60 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 60 + (Math.random() - 0.5) * 0.4;
      const dist = 100 + Math.random() * 350;
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        size: 2 + Math.random() * 5,
        dur: 0.9 + Math.random() * 0.8,
        delay: Math.random() * 0.2,
        color:
          Math.random() < 0.75
            ? "rgba(245,245,247,1)"
            : Math.random() < 0.5
              ? "rgba(237,223,224,1)"
              : "rgba(183,183,183,1)",
      };
    })
  ).current;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* Shockwave rings */}
      <motion.div
        initial={{ scale: 0.2, opacity: 1 }}
        animate={{ scale: 6, opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute w-32 h-32 rounded-full
        border-2 border-[#EDDFE0]/80"
      />
      <motion.div
        initial={{ scale: 0.2, opacity: 0.8 }}
        animate={{ scale: 4, opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.15 }}
        className="absolute w-32 h-32 rounded-full
        border border-[#F5F5F7]/60"
      />

      {/* Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: 0,
            scale: 0.2,
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            ease: "easeOut",
          }}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   REVEALED CONTENT — explosion + photo + details (row layout)
   ═══════════════════════════════════════════════════════════════ */
function RevealedContent({ highlights }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="relative w-full"
    >
      {/* ── Explosion burst (plays once) ── */}
      <ExplosionBurst />

      {/* ── Photo + details row ── */}
      <div className="relative z-10 flex flex-col lg:flex-row
        items-center lg:items-start gap-10 lg:gap-50 py-8">

        {/* Photo — left on desktop */}
        <motion.div
          initial={{ scale: 0.2, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.5,
            type: "spring",
            stiffness: 180,
            damping: 16,
          }}
          className="relative flex-shrink-0"
        >
          {/* Outer glow */}
          {/* <div className="absolute -inset-3 rounded-full
            bg-gradient-to-tr from-[#EDDFE0]/50 via-[#B7B7B7]/30 to-[#3B3B5E]/50
            blur-xl opacity-80" /> */}

          {/* Rotating conic ring */}
          {/* <div className="absolute -inset-2 rounded-full
            bg-[conic-gradient(from_0deg,#EDDFE0,transparent_30%,#B7B7B7,transparent_60%,#EDDFE0)]
            opacity-70 animate-[spin_10s_linear_infinite]" /> */}

          {/* Photo */}
          <div className="relative w-48 h-48 md:w-70 md:h-70 rounded-full border border-[#EDDFE0]/20
            overflow-hidden
           
            shadow-[0_0_60px_rgba(237,223,224,0.4)]">
            <img
              src="/My_Avatar.png"
              alt="Profile"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Online dot */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.3, type: "spring" }}
            className="absolute bottom-3 right-3
            w-6 h-6 rounded-full bg-[#7dd87d]
            border-[3px] border-[#050714]
            shadow-[0_0_14px_rgba(125,216,125,0.7)]"
          />
        </motion.div>

        {/* Details — right on desktop */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="text-[#EDDFE0]/70 tracking-[5px]
            text-sm uppercase mb-4">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl
            font-bold tracking-tight text-[#F5F5F7] mb-6">
            About{" "}
            <span className="text-transparent
              bg-clip-text bg-gradient-to-r
              from-[#EDDFE0] to-[#B7B7B7]">
              Me.
            </span>
          </h2>

          <p className="text-[#F5F5F7]/70 leading-8
            text-base md:text-lg max-w-2xl mb-6
            mx-auto lg:mx-0">
            I'm a Frontend Developer who loves bringing ideas to life through clean code and thoughtful design.
            I specialize in building responsive, interactive, and user-focused experiences with React.js and Next.js.
            My curiosity goes beyond the frontend, driving me to explore full-stack engineering and mobile app development.
            I'm passionate about learning new technologies, solving real-world problems, and building across platforms.
            For me, development is a continuous journey of creativity, learning, and turning possibilities into reality.
          </p>

          <div className="mb-8">
            <p className="text-[#EDDFE0]/60 text-xs
              tracking-[3px] uppercase mb-2">
              My approach
            </p>
            <p className="text-[#F5F5F7] font-medium text-lg
              bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7]
              bg-clip-text text-transparent">
              Design. Develop. Innovate.
            </p>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2
            rounded-full bg-[#EDDFE0] text-[#050714]
            px-7 py-3 font-medium
            hover:bg-[#F5F5F7] transition
            shadow-[0_0_24px_rgba(237,223,224,0.3)]
            hover:shadow-[0_0_36px_rgba(237,223,224,0.5)]"
          >
            Let's work together
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>

      {/* ── Highlights row (below photo + details) ── */}
      <div className="relative z-10 grid sm:grid-cols-3 gap-4
        mt-10 max-w-5xl mx-auto">
        {highlights.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 1.0 + index * 0.15,
            }}
            whileHover={{ y: -8 }}
            className="rounded-2xl border border-[#F5F5F7]/10
            bg-gradient-to-b from-[#0d1126]/70 to-[#050714]/70
            backdrop-blur-xl p-5
            hover:border-[#EDDFE0]/30
            hover:shadow-[0_0_30px_rgba(237,223,224,0.08)]
            transition-all duration-300
            relative overflow-hidden group"
          >
            <div className="absolute top-3 right-3 w-1 h-1
              rounded-full bg-[#F5F5F7]/40
              group-hover:bg-[#F5F5F7]
              group-hover:shadow-[0_0_8px_#F5F5F7]
              transition-all" />
            <div className="w-10 h-10 rounded-xl
              bg-[#EDDFE0]/10 border border-[#EDDFE0]/15
              flex items-center justify-center
              text-[#EDDFE0] mb-5">
              {item.icon}
            </div>
            <h4 className="font-semibold mb-3 text-[#F5F5F7]">
              {item.title}
            </h4>
            <p className="text-[#F5F5F7]/50 text-sm leading-6">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default About;