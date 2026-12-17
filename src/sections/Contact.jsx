import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

/* ────────────────────────────────────────────────────────────
   SETTINGS
   ──────────────────────────────────────────────────────────── */
const EMAIL = "shantees2000@gmail.com";
const PHONE = "+91 8137076869"; // ← replace with your real number
const LOCATION = "Alappuzha, Kerala, India";
const GITHUB = "https://github.com/ShantyShaji";
const LINKEDIN = "https://linkedin.com/in/shantimol-s";

const METHODS = [
  { id: "email", label: "Email", value: EMAIL, hint: "Click to copy", Icon: Mail, copyable: true, accent: "#EDDFE0" },
  { id: "phone", label: "Phone", value: PHONE, hint: "Click to copy", Icon: Phone, copyable: true, accent: "#B7B7B7" },
  { id: "github", label: "GitHub", value: "@ShantyShaji", hint: "View profile", Icon: Github, href: GITHUB, accent: "#F5F5F7" },
  { id: "linkedin", label: "LinkedIn", value: "shantimol-s", hint: "Connect", Icon: Linkedin, href: LINKEDIN, accent: "#EDDFE0" },
];

/* ────────────────────────────────────────────────────────────
   3D STARFIELD DATA
   ──────────────────────────────────────────────────────────── */
function makeStars(n) {
  let s = 7;
  const r = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const tones = ["#F5F5F7", "#EDDFE0", "#B7B7B7"];
  return Array.from({ length: n }, (_, i) => ({
    x: r() * 100,
    y: r() * 100,
    size: 1 + r() * 1.8,
    z: -520 + r() * 700,
    color: tones[i % 3],
    delay: r() * 3.5,
    twinkle: r() > 0.55,
  }));
}
const STARS = makeStars(110);

/* ────────────────────────────────────────────────────────────
   ORBIT RINGS (live in the same 3D space as the cube)
   ──────────────────────────────────────────────────────────── */
const RINGS = [
  { inset: "0%", rx: "74deg", ry: "0deg", d: "40s", moon: "#EDDFE0" },
  { inset: "6%", rx: "62deg", ry: "55deg", d: "28s", moon: "#F5F5F7" },
  { inset: "12%", rx: "80deg", ry: "-50deg", d: "20s", moon: "#B7B7B7" },
];

function Rings() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 h-[var(--o)] w-[var(--o)] -translate-x-1/2 -translate-y-1/2"
      style={{ transformStyle: "preserve-3d" }}
    >
      {RINGS.map((ring) => (
        <div
          key={ring.inset}
          className="mr-orbit absolute rounded-full border border-[#EDDFE0]/25"
          style={{
            inset: ring.inset,
            "--rx": ring.rx,
            "--ry": ring.ry,
            "--d": ring.d,
            transformStyle: "preserve-3d",
          }}
        >
          <span
            className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full"
            style={{ background: ring.moon, boxShadow: `0 0 16px ${ring.moon}` }}
          />
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   CUBE FACE — dims as it turns away, like real lighting
   ──────────────────────────────────────────────────────────── */
function Face({ m, i, active, isCopied, rot, onPress }) {
  const shade = useTransform(rot, (r) => {
    const a = ((((r + i * 90) % 360) + 540) % 360) - 180;
    const c = Math.cos((a * Math.PI) / 180);
    return 0.65 * (1 - Math.max(0, c));
  });

  return (
    <button
      type="button"
      onClick={() => onPress(i)}
      tabIndex={active ? 0 : -1}
      aria-label={
        active
          ? m.copyable
            ? `Copy ${m.label}: ${m.value}`
            : `Open ${m.label}`
          : `Show ${m.label}`
      }
      className="absolute inset-0 flex cursor-grab flex-col justify-between overflow-hidden rounded-xl border p-5 text-left active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EDDFE0]/60 md:p-6"
      style={{
        background: "linear-gradient(160deg,#151b3a 0%,#0a0e22 55%,#050714 100%)",
        borderColor: `${m.accent}55`,
        boxShadow: active
          ? `inset 0 0 60px ${m.accent}18, 0 0 60px ${m.accent}30`
          : `inset 0 0 60px ${m.accent}10`,
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform: `rotateY(${i * 90}deg) translateZ(calc(var(--s) / 2))`,
        transition: "box-shadow .5s",
      }}
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full blur-[50px]"
        style={{ background: `${m.accent}22` }}
      />

      <div
        className="relative flex h-12 w-12 items-center justify-center rounded-xl border md:h-14 md:w-14"
        style={{
          borderColor: `${m.accent}45`,
          background: `${m.accent}12`,
          boxShadow: `0 0 24px ${m.accent}28`,
        }}
      >
        <m.Icon size={22} style={{ color: m.accent }} />
      </div>

      <div className="relative">
        <p className="text-sm text-[#F5F5F7]/50">{m.label}</p>
        <p className="mt-1 break-all text-[15px] font-semibold leading-snug text-[#F5F5F7] md:text-lg">
          {m.value}
        </p>
        <p
          className="mt-3 flex items-center gap-1.5 text-xs transition-colors"
          style={{ color: isCopied ? "#EDDFE0" : "rgba(245,245,247,0.45)" }}
        >
          {isCopied ? (
            <>
              Copied <Check size={12} />
            </>
          ) : m.copyable ? (
            <>
              {m.hint} <Copy size={12} />
            </>
          ) : (
            <>
              {m.hint} <ArrowUpRight size={12} />
            </>
          )}
        </p>
      </div>

      {/* shading overlay */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[#050714]"
        style={{ opacity: shade }}
      />
    </button>
  );
}

/* Top and bottom caps so the cube is solid from every angle */
function Cap({ transform }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex items-center justify-center rounded-xl border border-[#EDDFE0]/25"
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(237,223,224,0.22), #0a0e22 62%, #050714)",
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
        transform,
      }}
    >
      <span className="bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7] bg-clip-text text-4xl font-bold tracking-tight text-transparent">
        SHA
      </span>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   SECTION
   ──────────────────────────────────────────────────────────── */
function Contact() {
  const reduce = useReducedMotion();

  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const [copied, setCopied] = useState(null);

  const active = ((index % 4) + 4) % 4;

  /* Cube rotation */
  const rotTarget = useMotionValue(0);
  const rotSpring = useSpring(rotTarget, { stiffness: 55, damping: 14 });
  const rot = reduce ? rotTarget : rotSpring;

  useEffect(() => {
    rotTarget.set(-index * 90);
  }, [index, rotTarget]);

  useEffect(() => {
    if (reduce || !auto || hold) return undefined;
    const t = setInterval(() => setIndex((i) => i + 1), 4500);
    return () => clearInterval(t);
  }, [reduce, auto, hold]);

  const goTo = (i) => {
    let delta = (((i - active) % 4) + 4) % 4;
    if (delta > 2) delta -= 4;
    setAuto(false);
    setIndex((cur) => cur + delta);
  };

  /* Drag to spin: follows the pointer, then glides and snaps to the nearest face */
  const drag = useRef({ moved: false, x: 0, startRot: 0, lastX: 0, lastT: 0, v: 0 });
  const [everDragged, setEverDragged] = useState(false);

  const onStageDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const d = drag.current;
    d.moved = false;
    d.x = e.clientX;
    d.startRot = rotTarget.get();
    d.lastX = e.clientX;
    d.lastT = performance.now();
    d.v = 0;

    const move = (ev) => {
      const dx = ev.clientX - d.x;
      if (!d.moved) {
        if (Math.abs(dx) < 6) return;
        d.moved = true;
        setAuto(false);
        setEverDragged(true);
      }
      rotTarget.set(d.startRot + dx * 0.45);
      const now = performance.now();
      const dt = now - d.lastT;
      if (dt > 0) d.v = 0.8 * d.v + 0.2 * (((ev.clientX - d.lastX) * 0.45) / dt);
      d.lastX = ev.clientX;
      d.lastT = now;
    };

    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      if (!d.moved) return;
      const glide = Math.max(-135, Math.min(135, d.v * 220));
      const next = Math.round(-(rotTarget.get() + glide) / 90);
      setIndex(next);
      rotTarget.set(-next * 90);
      setTimeout(() => {
        d.moved = false;
      }, 50);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  /* A drag that ends over a face must not count as a click on it */
  const onStageClickCapture = (e) => {
    if (drag.current.moved) {
      e.stopPropagation();
      e.preventDefault();
    }
  };

  /* Pointer parallax across the whole section */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });

  const starRotY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const starRotX = useTransform(sy, [-0.5, 0.5], [5, -5]);
  const sceneRotY = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const sceneRotX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const headRotY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const headRotX = useTransform(sy, [-0.5, 0.5], [5, -5]);

  const onSectionMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const stars = useMemo(() => STARS, []);

  const copyValue = async (id, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setTimeout(() => setCopied((cur) => (cur === id ? null : cur)), 1800);
    } catch {
      /* clipboard blocked: the value is still visible on the face */
    }
  };

  const onFace = (i) => {
    if (i !== active) return goTo(i);
    const m = METHODS[i];
    if (m.copyable) copyValue(m.id, m.value);
    else if (m.href) window.open(m.href, "_blank", "noopener,noreferrer");
    return undefined;
  };

  return (
    <section
      id="contact"
      onPointerMove={onSectionMove}
      className="relative overflow-hidden bg-[#050714] px-6 py-28 text-[#F5F5F7]"
    >
      <style>{`
        @keyframes mr-spin {
          from { transform: rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(0deg); }
          to   { transform: rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(360deg); }
        }
        @keyframes mr-twinkle { 0%,100% { opacity: .2 } 50% { opacity: 1 } }
        @keyframes mr-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-12px) } }
        .mr-orbit { animation: mr-spin var(--d, 30s) linear infinite; }
        .mr-twinkle { animation: mr-twinkle 3.5s ease-in-out infinite; }
        .mr-float { animation: mr-float 7s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .mr-orbit, .mr-twinkle, .mr-float { animation: none; }
        }
      `}</style>

      {/* Soft glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EDDFE0]/5 blur-[180px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-[#3B3B5E]/25 blur-[160px]" />

      {/* 3D starfield */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ perspective: 900 }}
      >
        <motion.div
          className="absolute -inset-[12%]"
          style={{ rotateX: starRotX, rotateY: starRotY, transformStyle: "preserve-3d" }}
        >
          {stars.map((s, i) => (
            <span
              key={i}
              className={`absolute rounded-full ${s.twinkle ? "mr-twinkle" : ""}`}
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: s.size,
                height: s.size,
                background: s.color,
                boxShadow: `0 0 ${s.size * 4}px ${s.color}`,
                opacity: s.twinkle ? undefined : 0.7,
                animationDelay: `${s.delay}s`,
                transform: `translateZ(${s.z}px)`,
              }}
            />
          ))}
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-4xl">
        {/* ── Headline ── */}
        <div className="mb-6 text-center" style={{ perspective: 1200 }}>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ rotateX: headRotX, rotateY: headRotY, transformStyle: "preserve-3d" }}
          >
            <h2 className="text-5xl font-bold leading-[0.95] tracking-tighter md:text-7xl lg:text-8xl">
              <span className="block text-[#F5F5F7]/40" style={{ transform: "translateZ(20px)" }}>
                Let&apos;s make
              </span>
              <span
                className="block bg-gradient-to-r from-[#EDDFE0] via-[#F5F5F7] to-[#B7B7B7] bg-clip-text text-transparent"
                style={{ transform: "translateZ(90px)" }}
              >
                something
              </span>
              <span className="block text-[#F5F5F7]/40" style={{ transform: "translateZ(20px)" }}>
                worth remembering.
              </span>
            </h2>

            <p
              className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-[#F5F5F7]/60"
              style={{ transform: "translateZ(40px)" }}
            >
              Whether it&apos;s a role, a project, or just a hello, my inbox is
              always open.
            </p>
          </motion.div>
        </div>

        {/* ── Stage: cube inside orbit rings ── */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
          onPointerDown={onStageDown}
          onClickCapture={onStageClickCapture}
          style={{ touchAction: "pan-y" }}
          className="relative h-[500px] cursor-grab select-none active:cursor-grabbing [--o:440px] [--s:220px] md:h-[680px] md:[--o:620px] md:[--s:290px]"
        >
          {/* ground shadow */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[4%] left-1/2 h-10 w-[55%] -translate-x-1/2 rounded-full bg-[#EDDFE0]/10 blur-2xl"
          />

          <div className="absolute inset-0" style={{ perspective: 1500 }}>
            <motion.div
              className="absolute inset-0"
              style={{ rotateX: sceneRotX, rotateY: sceneRotY, transformStyle: "preserve-3d" }}
            >
              <div
                className="mr-float absolute inset-0 flex items-center justify-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                <Rings />

                <motion.div
                  className="relative h-[var(--s)] w-[var(--s)]"
                  style={{ rotateX: -16, rotateY: rot, transformStyle: "preserve-3d" }}
                >
                  {METHODS.map((m, i) => (
                    <Face
                      key={m.id}
                      m={m}
                      i={i}
                      active={active === i}
                      isCopied={copied === m.id}
                      rot={rot}
                      onPress={onFace}
                    />
                  ))}
                  <Cap transform="rotateX(90deg) translateZ(calc(var(--s) / 2))" />
                  <Cap transform="rotateX(-90deg) translateZ(calc(var(--s) / 2))" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <p
          className={`mb-4 text-center text-xs text-[#F5F5F7]/40 transition-opacity duration-500 ${everDragged ? "opacity-0" : ""
            }`}
        >
          Drag the cube to spin it
        </p>

        {/* ── Face selector ── */}
        <div
          role="group"
          aria-label="Choose a way to reach me"
          className="mb-12 flex flex-wrap items-center justify-center gap-2"
        >
          {METHODS.map((m, i) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={active === i}
              onClick={() => goTo(i)}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EDDFE0]/50 ${active === i
                  ? "border-[#EDDFE0]/50 bg-[#EDDFE0]/10 text-[#EDDFE0] shadow-[0_0_24px_rgba(237,223,224,0.15)]"
                  : "border-[#F5F5F7]/10 text-[#F5F5F7]/50 hover:border-[#F5F5F7]/30 hover:text-[#F5F5F7]/80"
                }`}
            >
              <m.Icon size={15} />
              {m.label}
            </button>
          ))}
        </div>

        {/* ── Location + availability ── */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16 flex flex-wrap items-center justify-center gap-3"
        >
          <div className="flex items-center gap-2 rounded-full border border-[#F5F5F7]/10 bg-[#0d1126]/60 px-5 py-2.5 text-sm text-[#F5F5F7]/70 backdrop-blur-md">
            <MapPin size={14} className="text-[#EDDFE0]" />
            {LOCATION}
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#EDDFE0]/20 bg-[#EDDFE0]/[0.04] px-5 py-2.5 text-sm text-[#EDDFE0]/90 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EDDFE0] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EDDFE0]" />
            </span>
            Available for work
          </div>
        </motion.div>

        {/* ── Footer ── */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-between gap-4 border-t border-[#F5F5F7]/10 pt-8 md:flex-row"
        >
          <a href="#home" className="text-xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-[#EDDFE0] to-[#B7B7B7] bg-clip-text text-transparent">
              SH
            </span>
            <span className="text-[#F5F5F7]">A.</span>
          </a>

          <p className="text-xs text-[#F5F5F7]/30">
            © {new Date().getFullYear()} SHA. Crafted in the dark. ✦
          </p>

          <a
            href="#home"
            className="group flex items-center gap-1 text-xs text-[#F5F5F7]/50 transition-colors hover:text-[#EDDFE0]"
          >
            Back to top
            <ArrowUpRight
              size={12}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;