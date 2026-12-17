function Flag({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open all projects"
      className="pointer-events-auto group relative flex flex-col items-center rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60"
    >
      {/* Warm glow behind the flag */}
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 -z-10 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/25 blur-2xl transition-all duration-500 group-hover:bg-amber-300/45 group-hover:blur-3xl"
      />

      {/* Flag + pole — realistic SVG */}
      <svg
        viewBox="0 0 120 170"
        width="110"
        height="156"
        className="drop-shadow-[0_10px_28px_rgba(255,170,60,0.25)] transition-transform duration-300 group-hover:-translate-y-1"
        aria-hidden
      >
        <defs>
          {/* Gold fabric gradient — light to dark, gives volume */}
          <linearGradient id="flagFabric" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE08A" />
            <stop offset="45%" stopColor="#F5A623" />
            <stop offset="100%" stopColor="#B36A08" />
          </linearGradient>

          {/* Pole gradient — brushed metal */}
          <linearGradient id="poleMetal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8C8C96" />
            <stop offset="35%" stopColor="#F5F5F7" />
            <stop offset="65%" stopColor="#D9D9E0" />
            <stop offset="100%" stopColor="#6E6E78" />
          </linearGradient>

          {/* Finial ball */}
          <radialGradient id="finial" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#FFD27A" />
            <stop offset="100%" stopColor="#C97A0F" />
          </radialGradient>

          {/* Base plate */}
          <linearGradient id="baseMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B7B7B7" />
            <stop offset="100%" stopColor="#4A4A52" />
          </linearGradient>

          {/* Fabric shadow gradient (for the fold) */}
          <linearGradient id="flagShadow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(0,0,0,0.30)" />
            <stop offset="35%" stopColor="rgba(0,0,0,0)" />
            <stop offset="70%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.15)" />
          </linearGradient>

          {/* Small star emblem gradient */}
          <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="100%" stopColor="#FFD27A" />
          </radialGradient>
        </defs>

        {/* ── Base plate ── */}
        <ellipse cx="30" cy="162" rx="20" ry="4" fill="url(#baseMetal)" />
        <ellipse cx="30" cy="160" rx="20" ry="4" fill="#3A3A42" opacity="0.55" />

        {/* ── Pole ── */}
        <rect x="27" y="18" width="6" height="144" rx="3" fill="url(#poleMetal)" />
        {/* pole highlight */}
        <rect x="28.5" y="18" width="1.4" height="144" fill="#FFFFFF" opacity="0.55" />

        {/* ── Finial ball at the top ── */}
        <circle cx="30" cy="14" r="6" fill="url(#finial)" />
        <circle cx="28" cy="12" r="2" fill="#FFFFFF" opacity="0.7" />

        {/* ── Hoist sleeve (fabric wraps the pole) ── */}
        <rect x="28" y="24" width="7" height="66" rx="2" fill="#8C4E08" opacity="0.9" />

        {/* ── Pennant — a flowing triangular flag ── */}
        <g className="flag-fabric">
          {/* main flag body: curved top, curved bottom, pointed tip */}
          <path
            d="M 30 26
               C 55 20, 88 30, 108 40
               C 96 50, 96 56, 108 66
               C 90 76, 58 84, 30 86
               Z"
            fill="url(#flagFabric)"
          />
          {/* fabric shadow overlay for volume */}
          <path
            d="M 30 26
               C 55 20, 88 30, 108 40
               C 96 50, 96 56, 108 66
               C 90 76, 58 84, 30 86
               Z"
            fill="url(#flagShadow)"
          />
          {/* top fold highlight */}
          <path
            d="M 32 30 C 58 24, 88 33, 104 41"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.2"
            fill="none"
          />
          {/* bottom fold shadow */}
          <path
            d="M 32 82 C 58 80, 88 72, 104 63"
            stroke="rgba(0,0,0,0.35)"
            strokeWidth="1.2"
            fill="none"
          />
          {/* vertical fabric fold lines — gives the ripple */}
          <path
            d="M 52 24 C 50 40, 54 58, 52 78"
            stroke="rgba(0,0,0,0.18)"
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M 76 30 C 74 44, 78 58, 76 72"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.2"
            fill="none"
          />

          {/* Star emblem at the center of the flag */}
          <g transform="translate(66 55)">
            <circle r="6" fill="#1B1206" opacity="0.85" />
            <path
              d="M 0 -4.2 L 1.24 -1.3 L 4.3 -1.1 L 1.9 0.9 L 2.65 4.0 L 0 2.2 L -2.65 4.0 L -1.9 0.9 L -4.3 -1.1 L -1.24 -1.3 Z"
              fill="url(#starGlow)"
            />
          </g>
        </g>

        {/* ── small shadow of the flag on the pole ── */}
        <path
          d="M 30 26 L 30 86"
          stroke="rgba(0,0,0,0.25)"
          strokeWidth="1"
        />
      </svg>

      {/* Label */}
      <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-amber-200/85 transition-colors group-hover:text-amber-100">
        Plant the flag
      </span>
    </button>
  );
}

export default Flag;
