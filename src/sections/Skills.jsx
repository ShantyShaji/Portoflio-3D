import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import SkillsSolarSystem from "../three/SkillsSolarSystem";

function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [zoomHint, setZoomHint] = useState("Scroll to explore");
  const [navReady, setNavReady] = useState(false);
  const sectionRef = useRef(null);
  const isNavigating = useRef(false);
  const wheelAccum = useRef(0);
  const touchStartY = useRef(0);

  // ── Zoom state handler ──
  const handleZoomStateChange = (state) => {
    if (state === "expanded") {
      setZoomHint("Now scroll back out to return");
      setNavReady(false);
    } else if (state === "returned") {
      setZoomHint("Scroll down to continue · scroll up to go back");
      setNavReady(true);
    } else if (state === "start") {
      setZoomHint("Scroll to explore");
      setNavReady(false);
    } else if (state === "transitioning") {
      setNavReady(false);
    }
  };

  // ── Scroll listener — only active when navReady ──
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isSectionInView = () => {
      const rect = section.getBoundingClientRect();
      return (
        rect.top < window.innerHeight * 0.3 &&
        rect.bottom > window.innerHeight * 0.7
      );
    };

    const goTo = (targetId) => {
      if (isNavigating.current) return;
      isNavigating.current = true;
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setTimeout(() => {
        isNavigating.current = false;
        wheelAccum.current = 0;
        setNavReady(false);
        setZoomHint("Scroll to explore");
      }, 1000);
    };

    const onWheel = (e) => {
      if (!navReady) return;
      if (!isSectionInView() || isNavigating.current) return;
      wheelAccum.current += e.deltaY;
      if (wheelAccum.current > 80) goTo("projects");
      else if (wheelAccum.current < -80) goTo("about");
    };

    const onTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e) => {
      if (!navReady) return;
      if (!isSectionInView() || isNavigating.current) return;
      const deltaY = touchStartY.current - e.changedTouches[0].clientY;
      if (deltaY > 50) goTo("projects");
      else if (deltaY < -50) goTo("about");
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [navReady]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative bg-[#050714] overflow-hidden
      h-screen min-h-[600px] w-full"
    >
      {/* Background glows — behind the canvas */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px]
        bg-[#EDDFE0]/5 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[500px] h-[500px]
        bg-[#3B3B5E]/25 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2
        -translate-y-1/2 w-[600px] h-[600px]
        bg-[#1a2a6c]/15 blur-[180px] rounded-full pointer-events-none" />

      {/* Starfield */}
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(245,245,247,0.4) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* ── Heading — overlaid at top center ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="absolute top-8 md:top-12 left-1/2 -translate-x-1/2
        z-20 text-center px-6 pointer-events-none w-full max-w-3xl"
      >
        <p className="text-[#EDDFE0]/70 tracking-[5px] text-xs md:text-sm uppercase mb-3 md:mb-4">
          My expertise
        </p>
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#F5F5F7]">
          Technical{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7]">
            Skills.
          </span>
        </h2>
        <p className="hidden md:block text-[#F5F5F7]/60 mt-3 max-w-md leading-relaxed mx-auto text-sm">
          Drag to explore my skill universe — each planet is a technology I work with.
        </p>
      </motion.div>

      {/* ── Full-screen canvas ── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute inset-y-0 left-[4%] right-[4%] cursor-grab active:cursor-grabbing touch-pan-y z-10 md:left-0 md:right-0"
      >
        <SkillsSolarSystem
          onHover={setHoveredSkill}
          onZoomStateChange={handleZoomStateChange}
        />
      </motion.div>

      {/* ── Corner stars — top layer ── */}
      <div className="absolute top-6 left-6 w-1 h-1 rounded-full
        bg-[#F5F5F7] shadow-[0_0_8px_#F5F5F7] animate-pulse z-20 pointer-events-none" />
      <div className="absolute top-6 right-6 w-1 h-1 rounded-full
        bg-[#EDDFE0] shadow-[0_0_8px_#EDDFE0] animate-pulse z-20 pointer-events-none" />
      <div className="absolute bottom-20 left-6 w-1 h-1 rounded-full
        bg-[#B7B7B7] shadow-[0_0_8px_#B7B7B7] animate-pulse z-20 pointer-events-none" />

      {/* ── Hovered skill badge ── */}
      {hoveredSkill && (
        <motion.div
          key={hoveredSkill.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="absolute top-32 md:top-36 left-1/2 -translate-x-1/2
          px-6 py-2 rounded-full text-sm font-semibold
          bg-[#050714]/80 backdrop-blur-md border
          pointer-events-none z-30 whitespace-nowrap"
          style={{
            color: hoveredSkill.color,
            borderColor: hoveredSkill.color + "60",
            boxShadow: `0 0 28px ${hoveredSkill.color}40`,
          }}
        >
          {hoveredSkill.name}
        </motion.div>
      )}

      {/* ── Hint at bottom ── */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2
        text-[#F5F5F7]/50 text-xs tracking-[3px] uppercase
        pointer-events-none bg-[#050714]/60 backdrop-blur-md
        px-4 py-2 rounded-full border border-[#F5F5F7]/10
        z-30 whitespace-nowrap">
        ✦ {zoomHint} ✦
      </div>

      {/* ── Nav ready pulse — full screen ── */}
      {navReady && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 pointer-events-none z-20
          border-2 border-[#EDDFE0]/30" />
      )}

      {/* ── Top + bottom fade for readability ── */}
      <div className="absolute top-0 left-0 right-0 h-40
        bg-gradient-to-b from-[#050714] via-[#050714]/60 to-transparent
        pointer-events-none z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-24
        bg-gradient-to-t from-[#050714] via-[#050714]/60 to-transparent
        pointer-events-none z-10" />
    </section>
  );
}

export default Skills;